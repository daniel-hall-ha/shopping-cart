import { useDispatch, useSelector } from "react-redux";
import VenueList from "./VenueList";
import { display } from "../redux/DisplaySlice";

function Venues() {
  const venues = useSelector((state) => state.venues.origin);
  const dispatch = useDispatch()
  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-black/90">
      <div className="w-9/10 h-11/12 flex flex-col rounded-md bg-black-50/50 p-10">
        <div className="flex flex-row px-8 py-4 justify-between items-baseline text-white text-2xl">
          <h1 className="font-bold text-3xl">Select your venue room ...</h1>
          <i className="fa-solid fa-xmark" onClick={(() => dispatch(display('home')))}></i>
        </div>
        <div className="flex justify-center mt-5 overflow-scroll scrollbar-none">
          <div className="grid h-fit xs:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-10 px-10 pb-6">
            <VenueList items={venues} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Venues;
