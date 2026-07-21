import { useSelector } from "react-redux";
import "./App.css";
import Landing from "./landing";
import backgroundImage from "./assets/landing/background.jpeg";
import Venues from './venue/Venues'
import CartIcon from "./components/CartIcon";
import NavBar from "./components/NavBar";
import AddOns from "./addons/AddOns";
import Meals from "./meals/Meals"
import Summary from "./summary/Summary";

function App() {
  const display = useSelector((state) => state.display)

  return (
    <div
      className="w-screen min-h-screen max-h-screen bg-cover bg-center bg-no-repeat text-white text-shadow-2xs"
      style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${backgroundImage})` }}
    >
      <NavBar/>
      <Landing />
      { display === "venues" && <Venues /> }
      { display === "add-ons" && <AddOns /> }
      { display === "meals" && <Meals /> }
      { display === "summary" && <Summary /> }
      <CartIcon />
    </div>
  );
}

export default App;
