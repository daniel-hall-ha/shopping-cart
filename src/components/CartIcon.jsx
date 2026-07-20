import { useSelector } from "react-redux";
import Icon from "../assets/icons/cart.svg?react";

function CartIcon() {
  const item_number = useSelector((state) =>
    state.venues.cart.reduce((p_sum, item) => p_sum + item.quantity, 0) + 
    state.add_ons.cart.reduce((p_sum, item) => p_sum + item.quantity, 0) +
    state.meals.cart.length
  )
  return (
    <div className="absolute z-999 w-fit h-fit m-0 right-22 bottom-12 cursor-pointer">
      <div className="relative inline-block">
        <Icon className="w-16 h-16 fill-amber-100 border-none" />
        <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-lg font-bold text-amber-950">
          {item_number}
        </span>
      </div>
    </div>
  );
}

export default CartIcon;
