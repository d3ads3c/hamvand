export const shopCartStorageKey = "hamvand-demo-shop-cart";
export const shopOrderStorageKey = "hamvand-demo-shop-order";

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
