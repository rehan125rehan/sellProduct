// // src/redux/itemSlice.js
import { createSlice } from "@reduxjs/toolkit";

const itemSlice = createSlice({
  name: "item",
  initialState: {
    allItems: [],
    loading: false,
  },
  reducers: {
    setAllItems: (state, action) => {
      state.allItems = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const { setAllItems, setLoading } = itemSlice.actions;
export default itemSlice.reducer; // ✅ must be reducer
