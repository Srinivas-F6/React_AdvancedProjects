import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios'
export const fetching = createAsyncThunk(
    "get/Info",
    async(username)=>{
        console.log(username);
        const res = await axios.get(`https://api.github.com/users/${username}`);
        console.log(res.data);
         return res.data;
    }
)


const slice = createSlice({
    name: "slices",
    initialState:{
        list:[],
        loading:false
    },
    extraReducers: (builder)=>{
        builder
        .addCase(fetching.fulfilled, (state,action)=>{
            state.loading = true;
            state.list = action.payload;
        })
    }
})

export default slice.reducer;