"use client";

import {
   createContext,
   useCallback,
   useContext,
   useMemo,
   useState,
   useEffect,
   useSyncExternalStore,
   type ReactNode,
} from "react";
import {
   type CartItem,
   getCartItemCount,
   getCartTotal,
   loadCartFromStorage,
   saveCartToStorage,
} from "@/lib/cart";

const CART_CHANGE_EVENT = "nightmare-cart-change";

function emitCartChange() {
   window.dispatchEvent(new Event(CART_CHANGE_EVENT));
}

function subscribeToCart(callback: () => void) {
   window.addEventListener(CART_CHANGE_EVENT, callback);
   window.addEventListener("storage", callback);
   return () => {
      window.removeEventListener(CART_CHANGE_EVENT, callback);
      window.removeEventListener("storage", callback);
   };
}

type CartContextValue = {
   items: CartItem[];
   isOpen: boolean;
   itemCount: number;
   total: number;
   openCart: () => void;
   closeCart: () => void;
   toggleCart: () => void;
   addItem: (item: Omit<CartItem, "quantity">) => void;
   removeItem: (patternId: string) => void;
   updateQuantity: (patternId: string, quantity: number) => void;
   clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
   const [isOpen, setIsOpen] = useState(false);

   // const items = useSyncExternalStore(
   //   subscribeToCart,
   //   () => loadCartFromStorage(),
   //   () => [] as CartItem[]
   // );

   const [items, setItems] = useState<CartItem[]>(() => loadCartFromStorage());

   useEffect(() => {
      localStorage.setItem("cart", JSON.stringify(items));
   }, [items]);

   // const setItems = useCallback((updater: (prev: CartItem[]) => CartItem[]) => {
   //   const next = updater(loadCartFromStorage());
   //   saveCartToStorage(next);
   //   emitCartChange();
   // }, []);

   const openCart = () => setIsOpen(true);
   const closeCart = () => setIsOpen(false);
   const toggleCart = () => setIsOpen((prev) => !prev);

   const addItem = useCallback(
      (item: Omit<CartItem, "quantity">) => {
         setItems((prev) => {
            const existing = prev.find((i) => i.patternId === item.patternId);
            if (existing) {
               return prev.map((i) =>
                  i.patternId === item.patternId
                     ? { ...i, quantity: i.quantity + 1 }
                     : i,
               );
            }
            return [...prev, { ...item, quantity: 1 }];
         });
         setIsOpen(true);
      },
      [setItems],
   );

   const removeItem = (patternId: string) => {
      setItems((prev) => prev.filter((i) => i.patternId !== patternId));
   };

   const updateQuantity = (patternId: string, quantity: number) => {
      if (quantity < 1) return;
      setItems((prev) =>
         prev.map((i) => (i.patternId === patternId ? { ...i, quantity } : i)),
      );
   };

   const clearCart = useCallback(() => {
      saveCartToStorage([]);
      emitCartChange();
   }, []);

   const value = useMemo(
      () => ({
         items,
         isOpen,
         itemCount: getCartItemCount(items),
         total: getCartTotal(items),
         openCart,
         closeCart,
         toggleCart,
         addItem,
         removeItem,
         updateQuantity,
         clearCart,
      }),
      [
         items,
         isOpen,
         openCart,
         closeCart,
         toggleCart,
         addItem,
         removeItem,
         updateQuantity,
         clearCart,
      ],
   );

   return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
   const context = useContext(CartContext);
   if (!context) {
      throw new Error("useCart must be used within a CartProvider");
   }
   return context;
}
