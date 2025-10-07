import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from 'axios'


export const addInfo = createAsyncThunk(
    "add/tickets",
    async(booking) => {
        const res = await axios.post("http://localhost:8080/post/customerDetails",booking);
        return res.data;
    }
)

export const getDetails = createAsyncThunk(
    "get/details",
    async() =>{
        const res = await axios.get("http://localhost:8080/get/allBookings");
        console.log("2");
        console.log(res);
        return res.data;
    }
)

export const cancelBooking = createAsyncThunk(
    "get/cancelDetails",
    async({number,source,destination})=>{
        console.log("entered")
        const del = await axios.get("http://localhost:8080/get/canceled/details",number, source, destination);
        console.log(`http://localhost:8080/get/canceled/details/${number}/${source}/${destination}`);
        console.log(number)
        return del.data;
    }
)

export const getDetailsByNumber = createAsyncThunk("getDetailsByNumber",
    async({number}) =>{
        const res = await axios.get(`http://localhost:8080/get/TicketInfo/${number}`);
        console.log(res.data);
        return res.data;
    }
)


const booking = createSlice({
  name: "book",
  initialState: {
    bookings : [],
    loading : false,
  },
  reducers: {
  },
  extraReducers:(builder)=>{
    builder
    // addCase(addInfo.pending, (action, state)=>{
    //     console.log("false");
    // })
    .addCase(addInfo.fulfilled, (state, action)=>{
        state.loading = false;
        state.bookings.push(action.payload);
        console.log("Adding");
    })
    .addCase(addInfo.rejected, (state, action)=>{
        state.loading =  false;
        console.log(action.payload);
    })
    
    .addCase(getDetails.fulfilled, (state, action) => {
        state.loading = true;
        state.bookings = action.payload;
        console.log(action.payload);
    })

    .addCase(cancelBooking.fulfilled, (state,action)=>{
        state.bookings = action.payload;
        console.log(state.bookings);
    })

    .addCase(getDetailsByNumber.fulfilled, (state, action)=>{
        loading = false;
        state.bookings = action.payload;
    })
  }
});
export default booking.reducer;
