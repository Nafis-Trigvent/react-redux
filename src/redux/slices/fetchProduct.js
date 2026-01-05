import { createSlice } from "@reduxjs/toolkit";
import { fetchProduct } from "../actions/fetchProductAction";

 const fetchProductSlice = createSlice({
    name : "fetchProduct" ,
    initialState : {
        loading : false ,
        item : [] ,
        error : null ,
    } ,
    reducers : {} ,
    extraReducers : (builder) =>{
        builder.addCase(fetchProduct.pending , (state) => {
            state.loading = true ;
            state.error = null
        }).addCase( fetchProduct.fulfilled , (state , action) => {
            state.loading = false ;
            state.item = action.payload ;
        }).addCase(fetchProduct.rejected , (state , action ) => {
            state.loading = false ;
            state.error = action.payload
        })
    }
 })

 export default fetchProductSlice.reducer 