import { createSlice } from "@reduxjs/toolkit";

const userDetails = createSlice({
  name: "users",
  initialState: {
    userInfo: null,
  },
  reducers: {
    setUserDetails: (state, action) => {
      state.userInfo = action.payload;
    },
  },
});
export const { setUserDetails } = userDetails.actions;
export default userDetails.reducer;
