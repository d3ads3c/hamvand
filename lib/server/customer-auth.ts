import "server-only";

import { createHash, createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { ApiError } from "@/lib/server/api";
import { getPool } from "@/lib/server/db";

const sessionCookieName = "hamvand_session";
const sessionLifetimeDays = 30;
const otpLifetimeMinutes = 5;
const otpMaxAttempts = 5;
const otpPepper = process.env.AUTH_SECRET;

export type CustomerProfile = {
  id: number;
  phone: string;
  fullName: string | null;
  email: string | null;
  joinedAt: string;
};

type CustomerRow = {
  id: number;
  phone: string;
  full_name: string | null;
  email: string | null;
  red_date: Date | string;
  status: string;
};

function getOtpPepper() {
  if (!otpPepper || otpPepper.length < 32) {
    throw new ApiError(503, "AUTH_NOT_CONFIGURED", "ورود در حال حاضر در دسترس نیست.");
  }
  return otpPepper;
}

function hashOtp(phone: string, code: string) {
  return createHmac("sha256", getOtpPepper()).update(`${phone}:${code}`).digest("hex");
}

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function profileFromRow(row: CustomerRow): CustomerProfile {
  return {
    id: row.id,
    phone: row.phone,
    fullName: row.full_name,
    email: row.email,
    joinedAt: new Date(row.red_date).toISOString(),
  };
}

export function normalizeIranianPhone(value: unknown) {
  if (typeof value !== "string") {
    throw new ApiError(422, "VALIDATION_ERROR", "شماره همراه معتبر نیست.");
  }

  const digits = value
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[^\d+]/g, "");
  const national = digits.startsWith("+98")
    ? `0${digits.slice(3)}`
    : digits.startsWith("98")
      ? `0${digits.slice(2)}`
      : digits;

  if (!/^09\d{9}$/.test(national)) {
    throw new ApiError(422, "VALIDATION_ERROR", "شماره همراه را با ۱۱ رقم و با ۰۹ وارد کنید.");
  }
  return national;
}

export async function requestOtp(phone: string) {
  getOtpPepper();
  const pool = getPool();
  const rate = await pool.query<{ requests_last_minute: number; requests_last_hour: number }>(
    `SELECT
       count(*) FILTER (WHERE created_at > now() - interval '1 minute')::int AS requests_last_minute,
       count(*) FILTER (WHERE created_at > now() - interval '1 hour')::int AS requests_last_hour
     FROM public.auth_otps
     WHERE phone = $1 AND created_at > now() - interval '1 hour'`,
    [phone],
  );
  const recent = rate.rows[0];
  if (recent.requests_last_minute >= 1 || recent.requests_last_hour >= 5) {
    throw new ApiError(429, "RATE_LIMITED", "برای ارسال دوباره کد کمی صبر کنید.");
  }

  const code = String(randomInt(100_000, 1_000_000));
  const expiresAt = new Date(Date.now() + otpLifetimeMinutes * 60_000);
  const result = await pool.query<{ id: string }>(
    `INSERT INTO public.auth_otps (phone, code_hash, expires_at)
     VALUES ($1, $2, $3)
     RETURNING id`,
    [phone, hashOtp(phone, code), expiresAt],
  );

  try {
    await deliverOtp(phone, code);
  } catch (error) {
    await pool.query(
      "UPDATE public.auth_otps SET consumed_at = now() WHERE id = $1",
      [result.rows[0].id],
    );
    throw error;
  }

  return expiresAt.toISOString();
}

async function deliverOtp(phone: string, code: string) {
  const endpoint = process.env.MELI_SMS_URL;
  const username = process.env.MELI_SMS_USERNAME;
  const password = process.env.MELI_SMS_PASSWORD;
  const bodyId = process.env.MELI_SMS_BODY_ID;
  if (!endpoint || !username || !password || !bodyId) {
    throw new ApiError(503, "OTP_PROVIDER_NOT_CONFIGURED", "ارسال پیامک ورود پیکربندی نشده است.");
  }

  let url: URL;
  try {
    url = new URL(endpoint);
  } catch {
    throw new ApiError(503, "OTP_PROVIDER_NOT_CONFIGURED", "تنظیمات ارسال پیامک معتبر نیست.");
  }
  if ((url.protocol !== "https:" && url.protocol !== "http:") || url.username || url.password) {
    throw new ApiError(503, "OTP_PROVIDER_NOT_CONFIGURED", "نشانی ارسال پیامک معتبر نیست.");
  }
  if (process.env.NODE_ENV === "production" && url.protocol !== "https:") {
    throw new ApiError(503, "OTP_PROVIDER_NOT_CONFIGURED", "ارسال پیامک باید از اتصال امن استفاده کند.");
  }

  const data = new URLSearchParams({
    username,
    password,
    bodyId,
    to: phone,
    text: code,
  });

  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: {
        "content-type": "application/x-www-form-urlencoded; charset=UTF-8",
      },
      body: data.toString(),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
  } catch {
    throw new ApiError(503, "OTP_DELIVERY_FAILED", "ارسال کد تایید انجام نشد. دوباره تلاش کنید.");
  }
  if (!response.ok) {
    throw new ApiError(503, "OTP_DELIVERY_FAILED", "ارسال کد تایید انجام نشد. دوباره تلاش کنید.");
  }

  try {
    await response.json();
  } catch {
    throw new ApiError(503, "OTP_DELIVERY_FAILED", "پاسخ سرویس پیامک معتبر نیست.");
  }
}

export async function verifyOtp(phone: string, code: string) {
  if (!/^\d{6}$/.test(code)) {
    throw new ApiError(422, "VALIDATION_ERROR", "کد تایید باید ۶ رقم باشد.");
  }
  const pool = getPool();
  const client = await pool.connect();
  let sessionToken: string | undefined;
  let transactionOpen = false;

  try {
    await client.query("BEGIN");
    transactionOpen = true;
    const otpResult = await client.query<{ id: string; code_hash: string; attempt_count: number }>(
      `SELECT id, code_hash, attempt_count
       FROM public.auth_otps
       WHERE phone = $1 AND consumed_at IS NULL AND expires_at > now()
       ORDER BY created_at DESC
       LIMIT 1
       FOR UPDATE`,
      [phone],
    );
    const otp = otpResult.rows[0];
    if (!otp || otp.attempt_count >= otpMaxAttempts) {
      await client.query("ROLLBACK");
      transactionOpen = false;
      throw new ApiError(401, "INVALID_OTP", "کد تایید معتبر نیست یا منقضی شده است.");
    }

    const providedHash = Buffer.from(hashOtp(phone, code), "hex");
    const storedHash = Buffer.from(otp.code_hash, "hex");
    const matches = providedHash.length === storedHash.length && timingSafeEqual(providedHash, storedHash);
    if (!matches) {
      await client.query(
        "UPDATE public.auth_otps SET attempt_count = attempt_count + 1 WHERE id = $1",
        [otp.id],
      );
      await client.query("COMMIT");
      transactionOpen = false;
      throw new ApiError(401, "INVALID_OTP", "کد تایید معتبر نیست یا منقضی شده است.");
    }

    await client.query("UPDATE public.auth_otps SET consumed_at = now() WHERE id = $1", [otp.id]);
    let customerResult = await client.query<CustomerRow>(
      `SELECT id, phone, full_name, email, red_date, status
       FROM public.customers
       WHERE phone = $1
       FOR UPDATE`,
      [phone],
    );
    if (customerResult.rowCount === 0) {
      customerResult = await client.query<CustomerRow>(
        `INSERT INTO public.customers (phone, red_date, status, sub)
         VALUES ($1, now(), 'active', '')
         RETURNING id, phone, full_name, email, red_date, status`,
        [phone],
      );
    }

    const customer = customerResult.rows[0];
    if (customer.status !== "active") {
      await client.query("ROLLBACK");
      transactionOpen = false;
      throw new ApiError(403, "ACCOUNT_BLOCKED", "این حساب امکان ورود ندارد.");
    }

    sessionToken = randomBytes(32).toString("base64url");
    await client.query(
      `INSERT INTO public.customer_sessions (customer_id, token_hash, expires_at)
       VALUES ($1, $2, now() + ($3 * interval '1 day'))`,
      [customer.id, hashToken(sessionToken), sessionLifetimeDays],
    );
    await client.query("COMMIT");
    transactionOpen = false;
    return { customer: profileFromRow(customer), sessionToken };
  } catch (error) {
    if (transactionOpen) {
      try {
      await client.query("ROLLBACK");
      } catch (rollbackError) {
        console.error("OTP transaction rollback failed:", rollbackError);
      }
    }
    throw error;
  } finally {
    client.release();
  }
}

export async function getCurrentCustomer() {
  const cookieStore = await cookies();
  const token = cookieStore.get(sessionCookieName)?.value;
  if (!token) return null;

  const result = await getPool().query<CustomerRow>(
    `SELECT c.id, c.phone, c.full_name, c.email, c.red_date, c.status
     FROM public.customer_sessions s
     JOIN public.customers c ON c.id = s.customer_id
     WHERE s.token_hash = $1 AND s.revoked_at IS NULL
       AND s.expires_at > now() AND c.status = 'active'`,
    [hashToken(token)],
  );
  return result.rows[0] ? profileFromRow(result.rows[0]) : null;
}

export async function updateCustomerProfile(
  customerId: number,
  fullName: unknown,
  email: unknown,
) {
  if (typeof fullName !== "string" || fullName.trim().length < 2 || fullName.trim().length > 100) {
    throw new ApiError(422, "VALIDATION_ERROR", "نام باید بین ۲ تا ۱۰۰ نویسه باشد.");
  }

  let normalizedEmail: string | null = null;
  if (email !== null && email !== undefined && email !== "") {
    if (typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      throw new ApiError(422, "VALIDATION_ERROR", "نشانی ایمیل معتبر نیست.");
    }
    normalizedEmail = email.trim().toLowerCase();
  }

  try {
    const result = await getPool().query<CustomerRow>(
      `UPDATE public.customers
       SET full_name = $2, email = $3, updated_at = now()
       WHERE id = $1 AND status = 'active'
       RETURNING id, phone, full_name, email, red_date, status`,
      [customerId, fullName.trim(), normalizedEmail],
    );
    if (!result.rows[0]) {
      throw new ApiError(404, "CUSTOMER_NOT_FOUND", "حساب کاربری پیدا نشد.");
    }
    return profileFromRow(result.rows[0]);
  } catch (error) {
    if (isUniqueViolation(error)) {
      throw new ApiError(409, "EMAIL_ALREADY_USED", "این ایمیل برای حساب دیگری ثبت شده است.");
    }
    throw error;
  }
}

function isUniqueViolation(error: unknown): error is { code: string } {
  return typeof error === "object" && error !== null && "code" in error && error.code === "23505";
}

export async function revokeCurrentSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(sessionCookieName)?.value;
  if (token) {
    await getPool().query(
      "UPDATE public.customer_sessions SET revoked_at = now() WHERE token_hash = $1 AND revoked_at IS NULL",
      [hashToken(token)],
    );
  }
  cookieStore.set(sessionCookieName, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: sessionLifetimeDays * 24 * 60 * 60,
  };
}

export function sessionCookieNameForResponse() {
  return sessionCookieName;
}

