import { configureStore } from "@reduxjs/toolkit";
import tabReducer from "../slices/tabContent";
import userDetailsReducer from "../slices/userDetails";

export const store = configureStore({
  reducer: {
    tab: tabReducer,
    user: userDetailsReducer,
  },
});
