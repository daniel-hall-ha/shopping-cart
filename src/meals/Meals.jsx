import { useDispatch, useSelector } from "react-redux";
import MealsList from "./MealsList";
import { display } from "../redux/DisplaySlice";
import { on_people_num_change } from "../redux/MealSlice";

function AddOns() {
  const meals = useSelector((state) => state.meals.origin);
  const people = useSelector((state) => state.meals.number_of_people)
  const dispatch = useDispatch()
  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-black/90">
      <div className="w-9/10 h-11/12 flex flex-col rounded-md bg-black-50/50 p-10">
        <div className="flex flex-row px-8 py-4 justify-between items-baseline text-white text-2xl">
          <h1 className="font-bold text-3xl">Select meals ...</h1>
          <i className="fa-solid fa-xmark" onClick={() => dispatch(display('home'))}></i>
        </div>
        <div className="flex flex-col lg:flex-row justify-center items-center mt-5 overflow-scroll scrollbar-none gap-20">
          <div className="w-fit h-fit px-8 py-5 flex flex-row justify-start items-center bg-white/5 text-white rounded-md border border-amber-50/50">
            <h1 className="text-xl font-medium">Enter the total number of people:</h1>
            <input type="number" value={people > 0 ? people : ''} onChange={(event) => dispatch(on_people_num_change(event.target.value))} className="border-none w-30 h-30 text-6xl focus:outline-0 text-right" autoFocus></input>
          </div>
          <div className="flex flex-col justify-center items-center gap-10">
            <MealsList items={meals}/>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddOns;
