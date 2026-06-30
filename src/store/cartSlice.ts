import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { products } from "@/lib/data";

export type CartItem = {
  productId: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  wishlist: string[];
};

const initialState: CartState = {
  items: [],
  wishlist: []
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<{ productId: string; quantity?: number }>) => {
      const item = state.items.find((entry) => entry.productId === action.payload.productId);
      if (item) {
        item.quantity += action.payload.quantity ?? 1;
      } else {
        state.items.push({
          productId: action.payload.productId,
          quantity: action.payload.quantity ?? 1
        });
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((entry) => entry.productId !== action.payload);
    },
    updateQuantity: (state, action: PayloadAction<{ productId: string; quantity: number }>) => {
      const item = state.items.find((entry) => entry.productId === action.payload.productId);
      if (!item) {
        return;
      }

      item.quantity = Math.max(1, action.payload.quantity);
    },
    toggleWishlist: (state, action: PayloadAction<string>) => {
      if (state.wishlist.includes(action.payload)) {
        state.wishlist = state.wishlist.filter((id) => id !== action.payload);
      } else {
        state.wishlist.push(action.payload);
      }
    },
    clearCart: (state) => {
      state.items = [];
    }
  }
});

export const { addToCart, clearCart, removeFromCart, toggleWishlist, updateQuantity } =
  cartSlice.actions;
export const cartReducer = cartSlice.reducer;

export function hydrateCartItems(items: CartItem[]) {
  return items
    .map((item) => ({
      ...item,
      product: products.find((product) => product.id === item.productId)
    }))
    .filter((item) => item.product);
}
