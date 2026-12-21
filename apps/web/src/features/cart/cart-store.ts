import { z } from "zod";
import { cartReducer, EMPTY_CART } from "./cart-reducer";
import type { CartAction, CartState } from "./cart-reducer";

const STORAGE_KEY = "nuudel.cart";
const storedCartSchema = z.record(z.string(), z.int());

let state: CartState = EMPTY_CART;
let loaded = false;
const listeners = new Set<() => void>();

function load(): void {
  loaded = true;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    const parsed = storedCartSchema.safeParse(raw === null ? {} : JSON.parse(raw));
    if (!parsed.success) return;
    // Replaying through the reducer drops items no longer on the menu and clamps quantities.
    state = Object.entries(parsed.data).reduce<CartState>(
      (cart, [id, qty]) => cartReducer(cart, { type: "set", id, qty }),
      EMPTY_CART,
    );
  } catch {
    // Blocked storage or corrupt JSON: start with an empty cart.
  }
}

function save(): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // The cart still works for this page view without storage.
  }
}

/** A tiny external store so the cart can live in sessionStorage without a hydration mismatch. */
export const cartStore = {
  subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot(): CartState {
    if (!loaded) load();
    return state;
  },
  getServerSnapshot(): CartState {
    return EMPTY_CART;
  },
  dispatch(action: CartAction): void {
    if (!loaded) load();
    const next = cartReducer(state, action);
    if (next === state) return;
    state = next;
    save();
    listeners.forEach((listener) => listener());
  },
};
