import { on_load as venues_load } from "../redux/VenueSlice"
import { on_load as add_ons_load } from "../redux/AddOnSlice"
import { on_load as meals_load } from "../redux/MealSlice"

function FetchData(endpoint) {
    return async function (dispatch) {
        const BASE_URL = import.meta.env.VITE_BACKEND_ASSETS_BASE_URL
        try {
            const response = await fetch(`${BASE_URL}${endpoint}`)
            if (!response.ok)
                throw new Error("Failed to fetch data");
            const results = await response.json()
            console.log(results)
            if (endpoint === "venues")
                dispatch(venues_load(results))
            else if (endpoint === "add-ons")
                dispatch(add_ons_load(results))
            else if (endpoint === "meals")
                dispatch(meals_load(results))
        } catch (err){
            console.error(err)
        }
    }
}

export default FetchData