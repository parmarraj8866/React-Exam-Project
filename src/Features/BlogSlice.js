import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const URL = "http://localhost:3000/blog"

export const addBlog = createAsyncThunk('/addBlog', async (data) => {
    const res = await axios.post(URL, data)
    return res.data
})

export const viewBlog = createAsyncThunk('/viewBlog', async () => {
    const res = await axios.get(URL)
    return res.data
})

export const deleteBlog = createAsyncThunk('/deleteBlog', async (id) => {
    await axios.delete(`${URL}/${id}`)
    return id
})

export const updateBlog = createAsyncThunk('/updateBlog', async (data) => {
    let id = data.id
    const res = await axios.put(`${URL}/${id}`, data)
    return res.data
})

const BlogSlice = createSlice({
    name: 'blog',
    initialState: {
        blogList: []
    },
    reducers: {},
    extraReducers: (res) => {
        res
            .addCase(addBlog.fulfilled, (state, action) => {
                state.blogList.push(action.payload)
                console.log("action.payload ....", action.payload)
            })
            .addCase(viewBlog.fulfilled, (state, action) => {
                state.blogList = action.payload
            })
            .addCase(deleteBlog.fulfilled, (state, action) => {
                const { id } = action.payload
                const filteData = state.blogList.filter((ele) => {
                    return ele.id !== id
                })
                state.blogList = filteData
            })
            .addCase(updateBlog.fulfilled, (state, action) => {
                let { id } = action.payload
                const index = state.blogList.findIndex((ele) => ele.id == id)
                if (index != -1) {
                    state.blogList[index] = action.payload
                }
            })
    }
})


export default BlogSlice.reducer