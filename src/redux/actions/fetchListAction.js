import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchList = createAsyncThunk("fetch/list", async(_,{rejectWithValue})=>{
    try{
        const respone = await fetch("https://fakestoreapi.com/products");
        const result = await respone.json();
        // console.log(result)
        return result;

    } catch(err){
        rejectWithValue(err)
    }
})