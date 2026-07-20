import { useDispatch, useSelector } from "react-redux";
import { on_add, on_remove } from "../redux/VenueSlice";

function VenueList({ items }) {
  const BASE_URL = import.meta.env.VITE_BACKEND_ASSETS_BASE_URL;
  const cart = useSelector((state) => state.venues.cart);
  const dispatch = useDispatch();
  return (
    <>
      {items
        ? items.map((item) => (
            <div
              className="relative w-80 h-91 bg-white flex flex-col items-center flex-wrap rounded-md overflow-hidden shadow-sm"
              key={item.id}
            >
              {
              cart.find((cart_item) => cart_item.id === item.id)
                 &&
                <div className="absolute top-0 right-0 bg-amber-500 text-black/70 rounded-bl-md w-10 h-10 flex items-center justify-center text-base font-medium">
                  {cart.find((cart_item) => cart_item.id === item.id).quantity}
                </div>
              }
              <img
                src={BASE_URL + item.image.replace("/", "")}
                className="w-full h-48 object-cover"
                alt={item.name}
              />
              <div className="w-full flex-1 text-black/70 flex flex-col p-5 gap-1.5">
                <h1 className="font-medium text-xl">{item.name}</h1>
                <div className="text-lg">${item.cost_per_unit}</div>
                <div className="self-end mb-0.5">Capacity: {item.capacity}</div>
                <div className="self-end h-fit">
                  <button
                    className="py-1.5 px-3 mr-4 bg-amber-500 text-white rounded-md cursor-pointer text-sm"
                    onClick={() => dispatch(on_add(item))}
                  >
                    Add to Cart
                  </button>
                  <button
                    className="py-1.5 px-3 border border-red-500 text-red-500 rounded-md cursor-pointer text-sm"
                    onClick={() => dispatch(on_remove(item))}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        : "No data found"}
    </>
  );
}

export default VenueList;
