"use client";

import {
  createContext,
  useContext,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";
import { getProduct } from "@/data/products";
import type { CartItem } from "@/types";

interface CartContextValue {
  items: CartItem[];
  addItem: (id: string, quantity: number) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
}

type CartAction =
  | { type: "add"; id: string; quantity: number }
  | { type: "update"; id: string; quantity: number }
  | { type: "remove"; id: string }
  | { type: "clear" };

const CartContext = createContext<CartContextValue | null>(null);

function clampQuantity(quantity: number) {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(20, Math.max(1, Math.floor(quantity)));
}

function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
  if (action.type === "clear") return [];
  if (action.type === "remove") {
    return items.filter((item) => item.productId !== action.id);
  }
  if (action.type === "update") {
    return items.map((item) =>
      item.productId === action.id
        ? { ...item, quantity: clampQuantity(action.quantity) }
        : item,
    );
  }

  const existing = items.find((item) => item.productId === action.id);
  if (existing) {
    return items.map((item) =>
      item.productId === action.id
        ? { ...item, quantity: clampQuantity(item.quantity + action.quantity) }
        : item,
    );
  }
  return [
    ...items,
    { productId: action.id, quantity: clampQuantity(action.quantity) },
  ];
}

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [items, dispatch] = useReducer(cartReducer, []);

  const value = useMemo<CartContextValue>(() => {
    const totalItems = items.reduce((total, item) => total + item.quantity, 0);
    const subtotal = items.reduce((total, item) => {
      const product = getProduct(item.productId);
      return total + (product ? product.price * item.quantity : 0);
    }, 0);

    return {
      items,
      addItem: (id, quantity) => dispatch({ type: "add", id, quantity }),
      updateQuantity: (id, quantity) =>
        dispatch({ type: "update", id, quantity }),
      removeItem: (id) => dispatch({ type: "remove", id }),
      clearCart: () => dispatch({ type: "clear" }),
      totalItems,
      subtotal,
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return cart;
}
