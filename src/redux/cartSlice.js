import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    AddItem: (state, action) => {
      const existItem = state.find((item) => item.id == action.payload.id);
      if (existItem) {
        return state.map((item) =>
          item.id == action.payload.id ? { ...item, qty: item.qty + 1 } : item
        );
      } else {
        state.push(action.payload);
      }
    },
    RemoveItem: (state, action) => {
      const existItem = state.find((item) => item.id == action.payload.id);
      if (existItem) {
        if (action.payload?.trash) {
          return state.filter((item) => item.id !== action.payload.id);
        }
        return state.map((item) =>
          item.id == action.payload.id ? { ...item, qty: item.qty - 1 } : item
        );
      } else {
        state = state.filter((i) => i.id !== action.payload);
      }
    },
  },
});

export const { AddItem, RemoveItem } = cartSlice.actions;
export default cartSlice.reducer;
