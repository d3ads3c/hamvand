export function isShopEnabled() {
  return process.env.NEXT_PUBLIC_SHOP_ENABLED === "true";
}

export function arePaymentsEnabled() {
  return process.env.NEXT_PUBLIC_PAYMENTS_ENABLED === "true";
}
