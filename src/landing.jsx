import { useDispatch } from "react-redux";
import { display } from "./redux/DisplaySlice";
import FetchData from "./middlewares/FetchData";

function Landing() {
    
  const dispatch = useDispatch();

  return (
    <div className="fixed z-0 mx-5 xl:mx-50 h-screen flex justify-center items-center gap-10 text-lg">
      <div className="xl:w-1/3 mx-10 flex flex-col gap-8 items-start leading-loose">
        <h1 className="font-bold text-4xl leading-normal">
          Conference Expense Planner
        </h1>
        <p>Plan your next major event with us!</p>
        <button
          className="w-fit h-fit px-6 py-3 bg-amber-400 rounded-md text-sm text-black cursor-pointer"
          onClick={() => {
            dispatch(FetchData("venues"))
            dispatch(display("venues"))
        }}
        >
          Get Started
        </button>
      </div>
      <div className="w-2/3 leading-loose hidden lg:block">
        <p className="mt-6">
          Welcome to BudgetEase Solutions, your trusted partner in simplifying
          budget management and financial solutions. At BudgetEase, we
          understand the importance of effective budget planning and strive to
          provide intuitive, user-friendly solutions to meet the diverse needs
          of our clients.
        </p>
        <p className="mt-6">
          With a commitment to efficiency and innovation, we empower individuals
          and businesses to take control of their finances and achieve their
          goals with ease.
        </p>
        <p className="mt-6">
          At BudgetEase Solutions, our mission is to make budgeting effortless
          and accessible for everyone. Whether you're a small business owner, a
          busy professional, or an individual looking to manage your personal
          finances, we offer tailored solutions to streamline your budgeting
          process.
        </p>
      </div>
    </div>
  );
}

export default Landing;
