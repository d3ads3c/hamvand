export const shopCartStorageKey = "hamvand-shop-cart";
export const shopOrderStorageKey = "hamvand-shop-order";

export type ShopCartItem = {
  id: string;
  productSlug: string;
  quantity: number;
  displayName: string;
  treeType?: string;
  bannerTemplate?: string;
  recipientPhone?: string;
  deliveryDate?: string;
  deliveryTime?: string;
};

export type ShopOrder = {
  orderNumber: string;
  customerName: string;
  email: string;
  createdAt: string;
  items: ShopCartItem[];
};

export function getStoredShopCart(): ShopCartItem[] {
  try {
    const stored = window.localStorage.getItem(shopCartStorageKey);
    const parsed: unknown = stored ? JSON.parse(stored) : [];
    return Array.isArray(parsed)
      ? parsed.filter((item): item is ShopCartItem => (
        typeof item === "object"
        && item !== null
        && "id" in item
        && typeof item.id === "string"
        && "productSlug" in item
        && typeof item.productSlug === "string"
      ))
      : [];
  } catch {
    return [];
  }
}
