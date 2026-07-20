import { useDispatch, useSelector } from "react-redux";
import { on_select } from "../redux/MealSlice";

function MealsList({ items }) {
  const dispatch = useDispatch();
  const selectedList = useSelector((state) => state.meals.cart);
  return (
    <>
      {items
        ? items.map((item) => (
            <div
              className={
                (selectedList.some(selected => selected.id === item.id))?
                  "w-120 h-30 px-7 py-5 border border-amber-50/50 bg-white text-black/70 flex flex-row gap-5 items-start rounded-md shadow-sm cursor-pointer"
                :
                  "w-120 h-30 px-7 py-5 border border-amber-50/50 flex flex-row gap-5 items-start rounded-md shadow-sm cursor-pointer"
              }
              key={item.id}
              onClick={() => dispatch(on_select(item))}
            >
              <div className="flex-1 w-full h-full flex flex-col gap-1">
                <h1 className="font-medium text-xl">{item.name}</h1>
                <div>{item.description}</div>
              </div>
              <div className="m-auto">
                <span className="font-medium text-2xl">
                  ${item.cost_per_person}
                </span>
                <br></br>NET per person
              </div>
            </div>
          ))
        : "No data found"}
    </>
  );
}

export default MealsList;
