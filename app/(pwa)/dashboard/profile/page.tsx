"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Profile = {
  phone: string;
  fullName: string | null;
  email: string | null;
  joinedAt: string;
};

type ApiResponse<T> = {
  data?: T;
  error?: { message?: string };
};

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/v1/auth/me", { cache: "no-store" })
      .then(async (response) => {
        const result = await response.json() as ApiResponse<Profile>;
        if (response.status === 401) {
          router.replace("/login?next=%2Fdashboard%2Fprofile");
          return;
        }
        if (!response.ok || !result.data) {
          throw new Error(result.error?.message || "دریافت اطلاعات حساب انجام نشد.");
        }
        if (active) {
          setProfile(result.data);
          setFullName(result.data.fullName ?? "");
          setEmail(result.data.email ?? "");
        }
      })
      .catch((error: unknown) => {
        if (active) setMessage(error instanceof Error ? error.message : "دریافت اطلاعات حساب انجام نشد.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [router]);

  async function saveProfile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      const response = await fetch("/api/v1/me", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ fullName, email: email || null }),
      });
      const result = await response.json() as ApiResponse<Profile>;
      if (response.status === 401) {
        router.replace("/login?next=%2Fdashboard%2Fprofile");
        return;
      }
      if (!response.ok || !result.data) {
        throw new Error(result.error?.message || "ذخیره اطلاعات انجام نشد.");
      }
      setProfile(result.data);
      setMessage("اطلاعات حساب ذخیره شد.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "ذخیره اطلاعات انجام نشد.");
    } finally {
      setSaving(false);
    }
  }

  async function logout() {
    setMessage("");
    try {
      const response = await fetch("/api/v1/auth/logout", { method: "POST" });
      if (!response.ok) throw new Error("خروج از حساب انجام نشد.");
      router.replace("/login");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "خروج از حساب انجام نشد.");
    }
  }

  return (
    <main className="min-h-dvh bg-background px-4 pb-32 pt-6 sm:px-8 sm:pt-10">
      <div className="mx-auto max-w-3xl">
        <header className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-primary">حساب کاربری</p>
            <h1 className="mt-2 text-3xl font-black">پروفایل من</h1>
          </div>
          <Link href="/dashboard" className="text-sm font-bold text-primary">بازگشت</Link>
        </header>

        <section className="mt-7 rounded-3xl bg-white p-5 sm:p-8">
          {loading ? (
            <p role="status" className="py-8 text-center text-sm text-black/60">در حال دریافت اطلاعات...</p>
          ) : !profile ? (
            <div className="py-6 text-center">
              <p className="font-bold">اطلاعات حساب در دسترس نیست.</p>
              <p role="alert" className="mt-2 text-sm text-red-700">{message}</p>
              <Link href="/login" className="mt-5 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-bold text-white">ورود دوباره</Link>
            </div>
          ) : (
            <>
              <form onSubmit={saveProfile} className="space-y-5">
                <div>
                  <label htmlFor="profile-phone" className="text-sm font-bold">شماره همراه</label>
                  <input id="profile-phone" value={profile.phone} readOnly dir="ltr" className="mt-2 min-h-12 w-full rounded-xl border border-black/10 bg-black/5 px-4 text-left text-sm text-black/60" />
                  <p className="mt-2 text-xs leading-5 text-black/50">برای تغییر شماره همراه باید آن را دوباره تایید کنید.</p>
                </div>
                <div>
                  <label htmlFor="profile-name" className="text-sm font-bold">نام و نام خانوادگی</label>
                  <input id="profile-name" autoComplete="name" required minLength={2} maxLength={100} value={fullName} onChange={(event) => setFullName(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-black/15 bg-white px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary/40" />
                </div>
                <div>
                  <label htmlFor="profile-email" className="text-sm font-bold">ایمیل <span className="font-normal text-black/45">(اختیاری)</span></label>
                  <input id="profile-email" type="email" autoComplete="email" maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 min-h-12 w-full rounded-xl border border-black/15 bg-white px-4 text-left text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary/40" dir="ltr" />
                </div>
                <p className="text-xs text-black/55">عضویت از {new Date(profile.joinedAt).toLocaleDateString("fa-IR")}</p>
                {message && <p role="status" aria-live="polite" className="rounded-xl bg-primary/5 px-4 py-3 text-sm leading-6">{message}</p>}
                <button disabled={saving} type="submit" className="min-h-12 w-full rounded-full bg-primary px-6 py-3 font-bold text-white disabled:cursor-wait disabled:opacity-60">
                  {saving ? "در حال ذخیره..." : "ذخیره تغییرات"}
                </button>
              </form>
              <div className="mt-8 border-t border-black/10 pt-5">
                <button type="button" onClick={logout} className="text-sm font-bold text-red-700">خروج از حساب</button>
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
