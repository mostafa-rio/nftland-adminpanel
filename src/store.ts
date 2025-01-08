import { configureStore } from "@reduxjs/toolkit";
import { RTKQueryService } from "./RTKQueryService";
import authSlice from "./features/auth/authSlice";

export const store = configureStore({
  reducer: {
    // automatically calls combine reducers in redux
    auth: authSlice,
    [RTKQueryService.reducerPath]: RTKQueryService.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(RTKQueryService.middleware),
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
