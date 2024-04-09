import { TAuthUser } from "@/types/Entities";
import { PayloadAction, createSlice } from "@reduxjs/toolkit";
const storageUser = localStorage.getItem("user");
const token = localStorage.getItem("token");
type TAuthState = {
  user: TAuthUser | null;
  accessToken: string | null;
  // status: "idle" | "loading" | "failed";
};
const initialState: TAuthState = {
  user: storageUser ? JSON.parse(storageUser) : null,
  accessToken: token || null,
  // status: "idle",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthUser: (
      state,
      action: PayloadAction<{ token: string; user: TAuthUser }>
    ) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.token;
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
    },
  },
});

export const getAuthUserSelector = (state: TAuthState) => state.user;
export const getAccessTokenSelector = (state: TAuthState) => state.accessToken;
export const getIsLoggedIn = (state: TAuthState) =>
  state.accessToken && state.user;

export const { setAuthUser: setAuthUserAction, logout: logoutAction } =
  authSlice.actions;
export default authSlice.reducer;
