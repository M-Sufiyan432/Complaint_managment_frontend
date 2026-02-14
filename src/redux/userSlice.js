import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: 'user',
  initialState: {
    userData: null,
    authChecked: false,
  },
  reducers: {
    setUserData: (state, action) => {
      state.userData = action.payload;
      console.log("Redux state",action.payload);
      
      state.authChecked = true;
    },
    logOutUser: (state) => {
      state.userData = null;
      state.authChecked = true;
    },
  },
});

export const {setUserData,logOutUser,setAuthChecked} = userSlice.actions;
export default userSlice.reducer;