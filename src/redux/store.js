import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../features/counter/counterSlice'
import listDataReducer from "./slices/fetchList"
import productDataReducer from './slices/fetchProduct'

export const store =  configureStore({
    reducer : {
        counter : counterReducer ,
        listData: listDataReducer ,
        productData : productDataReducer ,
    } ,
})