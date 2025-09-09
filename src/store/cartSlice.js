import { configureStore, createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: {} },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      if (!state.items[product.id]) state.items[product.id] = { product, qty: 0 };
      state.items[product.id].qty += 1;
    },
    increaseQty: (state, action) => {
      const id = action.payload;
      if (state.items[id]) state.items[id].qty += 1;
    },
    decreaseQty: (state, action) => {
      const id = action.payload;
      if (state.items[id]) {
        state.items[id].qty -= 1;
        if (state.items[id].qty <= 0) delete state.items[id];
      }
    },
    removeItem: (state, action) => { delete state.items[action.payload]; },
    clearCart: (state) => { state.items = {}; }
  }
});

export const { addToCart, increaseQty, decreaseQty, removeItem, clearCart } = cartSlice.actions;

const store = configureStore({
  reducer: { cart: cartSlice.reducer }
});

export default store;