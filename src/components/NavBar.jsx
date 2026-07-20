import { useDispatch } from "react-redux";
import { display } from "../redux/DisplaySlice";
import FetchData from "../middlewares/FetchData";

function NavBar() {
  const dispatch = useDispatch();
  return (
    <div className="z-10 fixed w-screen h-fit flex flex-row justify-between items-center px-8">
      <h1 className="text-2xl font-bold">Conference Expense Planner</h1>
      <ul className="flex flex-row justify-start items-center">
        <li
          className="cursor-pointer px-8 py-6 hover:bg-amber-950/50"
          onClick={() => {
            dispatch(FetchData("venues"))
            dispatch(display("venues"))
          }}
        >
          Venue
        </li>
        <li
          className="cursor-pointer px-8 py-6 hover:bg-amber-950/50"
          onClick={() => {
            dispatch(FetchData("add-ons"))
            dispatch(display("add-ons"))
          }}
        >
          Add-Ons
        </li>
        <li className="cursor-pointer px-8 py-6 hover:bg-amber-950/50"
        onClick={() => {
          dispatch(FetchData("meals"))
          dispatch(display("meals"))
        }}
        >
          Meals
        </li>
      </ul>
    </div>
  );
}

export default NavBar;
