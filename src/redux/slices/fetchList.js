import { createSlice } from "@reduxjs/toolkit";
import { fetchList } from "../actions/fetchListAction";

const fetchListSlice = createSlice({
    name: "fetchList",
    initialState: { 
        loading: false,
        list: [],
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchList.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        builder.addCase(fetchList.fulfilled, (state, action) => {
            state.loading = false;
            state.list = action.payload;
        })
        builder.addCase(fetchList.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
        })
    }
})
export default fetchListSlice.reducer;