import { configureStore } from '@reduxjs/toolkit'
import DisplaySlice from './DisplaySlice'
import VenueSlice from './VenueSlice'
import AddOnSlice from './AddOnSlice'
import MealSlice from './MealSlice'

export const store = configureStore({
    reducer: {
        display: DisplaySlice,
        venues: VenueSlice,
        add_ons: AddOnSlice,
        meals: MealSlice
    }
})
