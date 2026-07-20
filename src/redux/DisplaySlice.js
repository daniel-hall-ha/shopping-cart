import { createSlice } from "@reduxjs/toolkit";

export const DisplaySlice = createSlice({
    name: 'display',
    initialState: 'home',
    reducers: {
        display: (state, actions) => {
            return actions.payload
        }
    }
})

export default DisplaySlice.reducer
export const { display } = DisplaySlice.actions