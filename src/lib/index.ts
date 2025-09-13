import { configureStore } from "@reduxjs/toolkit";
import  cars from "./features/carSlice";

export const store = configureStore({
  reducer: {
    cars,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
