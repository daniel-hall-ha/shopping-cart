import { createSlice } from "@reduxjs/toolkit";

export const MealSlice = createSlice({
    name: 'meals',
    initialState: {
        origin: [],
        cart: [],
        number_of_people: 0,
        cart_total_amount: 0
    },
    reducers: {
        on_load: (state, actions) => {
            if (!state.origin.length)
                state.origin = actions.payload
        },
        on_people_num_change: (state, actions) => {
            state.number_of_people = actions.payload
            state.cart_total_amount = state.number_of_people * state.cart.reduce((prev,next) => prev + next.cost_per_person, 0)
        },
        on_select: (state, actions) => {
            const item_exists_in_cart = state.cart.find(item => item.id === actions.payload.id)
            if (!item_exists_in_cart) {
                state.cart.push(actions.payload)
            } else {
                state.cart = state.cart.filter(item => item.id !== actions.payload.id)
            }
            state.cart_total_amount = state.number_of_people * state.cart.reduce((prev,next) => prev + next.cost_per_person, 0)
        }
    }
})

export default MealSlice.reducer
export const { on_load, on_people_num_change, on_select } = MealSlice.actions
