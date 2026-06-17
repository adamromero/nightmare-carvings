export type CartItem = {
   patternId: string;
   slug: string;
   title: string;
   price: number;
   previewUrl: string;
   quantity: number;
};

export const CART_STORAGE_KEY = "nightmare-carvings-cart";

export function formatPrice(cents: number): string {
   return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
   }).format(cents / 100);
}

export function getCartTotal(items: CartItem[]): number {
   return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function getCartItemCount(items: CartItem[]): number {
   return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function loadCartFromStorage(): CartItem[] {
   if (typeof window === "undefined") return [];
   try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      return stored ? (JSON.parse(stored) as CartItem[]) : [];
   } catch {
      return [];
   }
}

export function saveCartToStorage(items: CartItem[]): void {
   if (typeof window === "undefined") return;
   localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
}
