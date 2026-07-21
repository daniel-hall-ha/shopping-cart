import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import emailRouter from "./routes/email.js"
import morgan from "morgan";
import fruitRouter from "./routes/fruits.js"
import roomsRouter from "./routes/venues.js"
import addOnsRouter from "./routes/addOns.js"
import path from "path"
import mealsRouter from "./routes/meals.js"

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// app.use("/api", emailRouter)
// app.use("/api", fruitRouter)
app.use("/api", roomsRouter)
app.use("/api/venues", express.static(path.join(process.cwd(), "assets/venues")));
app.use("/api", addOnsRouter)
app.use("/api/add-ons", express.static(path.join(process.cwd(), "assets/add_ons")))
app.use("/api", mealsRouter)

app.listen(3001, () => {
  console.log("Server running on http://localhost:3001");
});