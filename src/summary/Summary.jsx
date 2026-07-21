import { useSelector, useDispatch } from "react-redux";
import { display } from "../redux/DisplaySlice";
import "./Summary.css"
function Summary() {
  const meals_cart = useSelector((state) => state.meals.cart);
  const venues_cart = useSelector((state) => state.venues.cart);
  const add_ons_cart = useSelector((state) => state.add_ons.cart);
  const number_of_people = useSelector((state) => state.meals.number_of_people)
  const meals_total_amount = useSelector((state) => state.meals.cart_total_amount)
  const total_amount =
    meals_total_amount +
    useSelector((state) => state.venues.cart_total_amount) +
    useSelector((state) => state.add_ons.cart_total_amount);
  const dispatch = useDispatch();
  console.log(meals_cart)
  console.log(venues_cart)
  console.log(add_ons_cart)
  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-black/90">
      <div className="w-9/10 h-11/12 flex flex-col rounded-md bg-black-50/50 p-10">
        <div className="flex flex-row px-8 py-4 justify-between items-baseline text-white text-2xl">
          <h1 className="font-bold text-3xl">Summary</h1>
          <i
            className="fa-solid fa-xmark"
            onClick={() => dispatch(display("home"))}
          ></i>
        </div>
        <div className="px-8">
          <h1 className="font-bold text-white text-6xl">$ {total_amount}</h1>
          <div className="mt-3"> IN TOTAL </div>
        </div>
        <div className="flex flex-1 flex-col lg:flex-row justify-center items-center mt-5 overflow-scroll scrollbar-none gap-20">
          <div className="w-full h-full px-8 py-5 flex flex-row justify-start items-start bg-white/5 overflow-scroll scrollbar-none text-white rounded-md border border-amber-50/50">
            <table className="text-lg w-full h-fit">
              <thead className="font-bold">
                <tr>
                  <td>Name</td>
                  <td>Unit Cost</td>
                  <td>Quantity</td>
                  <td>Total Cost</td>
                </tr>
              </thead>
              <tbody>
                {venues_cart.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}<div className="ml-3 text-sm px-2 py-1 bg-black rounded-md inline">Capacity: {item.capacity}</div></td>
                    <td>{item.unit_price}</td>
                    <td>{item.quantity}</td>
                    <td>{item.total_amount}</td>
                  </tr>
                ))}
                {add_ons_cart.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.unit_price}</td>
                    <td>{item.quantity}</td>
                    <td>{item.total_amount}</td>
                  </tr>
                ))}
                {meals_cart.map((item) => (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.cost_per_person}</td>
                    <td>{number_of_people}</td>
                    <td>{item.total_amount}</td>
                  </tr>
                ))}
              </tbody>
            </table> 
          </div>
        </div>
      </div>
    </div>
  );
}

export default Summary;
