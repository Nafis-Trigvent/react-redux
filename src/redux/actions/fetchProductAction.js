import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchProduct = createAsyncThunk("fetch/product", async (_, {rejectWithValue})=>{
    try {
        const res = await fetch("https://fakestoreapi.com/products") ;
        if(!res.ok){
            throw new Error(" failed to fetch data")
        }
        const data = await res.json()
        console.log(data)           
        return data ;
    } catch (err) {
        return rejectWithValue(err.message)
    }
}) 