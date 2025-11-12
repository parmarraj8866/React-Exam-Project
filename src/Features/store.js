import { configureStore } from "@reduxjs/toolkit";
import blog from './BlogSlice'

export const store = configureStore({
    reducer: blog
})

