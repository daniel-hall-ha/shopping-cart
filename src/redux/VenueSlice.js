import { createSlice } from "@reduxjs/toolkit";

export const VenueSlice = createSlice({
    name: 'venues',
    initialState: {
        origin: [],
        cart: [],
        cart_total_amount: 0
    },
    reducers: {
        on_load: (state, actions) => {
            if (!state.origin.length)
                state.origin = actions.payload
        },
        on_add: (state, actions) => {
            const item_exists_in_cart = state.cart.find(item => item.id === actions.payload.id)
            if (item_exists_in_cart) {
                item_exists_in_cart.quantity += 1
                item_exists_in_cart.total_amount = item_exists_in_cart.total_amount + item_exists_in_cart.unit_price
                state.cart_total_amount += item_exists_in_cart.unit_price
            } else {
                const item_exists_in_origin = state.origin.find(item => item.id === actions.payload.id)
                state.cart.push({
                    id: item_exists_in_origin.id,
                    name: item_exists_in_origin.name,
                    unit_price: item_exists_in_origin.cost_per_unit,
                    capacity: item_exists_in_origin.capacity,
                    quantity: 1,
                    total_amount: item_exists_in_origin.cost_per_unit
                })            
                state.cart_total_amount += item_exists_in_origin.cost_per_unit
            }
        },
        on_remove: (state, actions) => {
            const item_exists_in_cart = state.cart.find(item => item.id === actions.payload.id)
            if (item_exists_in_cart && item_exists_in_cart.quantity > 1) {
                item_exists_in_cart.quantity -= 1
            } else if (item_exists_in_cart.quantity === 1) {
                state.cart = state.cart.filter(item => item.id !== actions.payload.id)
            }
            if (state.cart.id)
                item_exists_in_cart.total_amount = item_exists_in_cart.total_amount - item_exists_in_cart.unit_price
        }
    }
})

export default VenueSlice.reducer
export const { on_load, on_add, on_remove } = VenueSlice.actions
