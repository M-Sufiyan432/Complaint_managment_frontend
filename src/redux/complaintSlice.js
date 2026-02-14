import { createSlice } from "@reduxjs/toolkit";

 const complaintSlice = createSlice({
    name : "complaint",
    initialState:{
        complaintData : [],
    },
    reducers:{
        setComplaintData :(state,action)=>{
             state.complaintData = action.payload
        }
    }
})


export const {setComplaintData} = complaintSlice.actions;
export default complaintSlice.reducer