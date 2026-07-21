import { useSelector } from "react-redux";
import { useDispatch } from "react-redux"; 
import { display } from "../redux/DisplaySlice";
import cartIcon from "../assets/icons/cart.png"

function CartIcon() {
  const item_number = useSelector((state) =>
    state.venues.cart.reduce((p_sum, item) => p_sum + item.quantity, 0) + 
    state.add_ons.cart.reduce((p_sum, item) => p_sum + item.quantity, 0) +
    state.meals.cart.length
  )
  const active = useSelector((state) => state.display)
  const dispatch = useDispatch()
  return (
    <div className="absolute z-999 w-fit h-fit m-0 right-22 bottom-12 cursor-pointer" onClick={() => active !== 'summary' ? dispatch(display('summary')) : dispatch(display('home'))}>
      <div className="relative inline-block">
        <img className="w-16 h-16" src={cartIcon} />
        <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-lg font-bold text-amber-950">
          {item_number}
        </span>
      </div>
    </div>
  );
}

export default CartIcon;
