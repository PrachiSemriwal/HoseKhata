import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import mongoose from "mongoose";
import UserRouter from "./api/routers/user_router";
import MilkBillRoutes from "./api/routers/milk_bill_router";
import MilkEntryRoutes from "./api/routers/mil_entry_router";
import VegetableBillRoutes from "./api/routers/vegetable_router";
import GroceryListRoutes from "./api/routers/grocery_router";


mongoose.connect(process.env.DATABASE_URL!)
.then(() => {
  console.log("MongoDB Connected");
})
.catch((ex) => {
  console.log(`MONGO_ERR: ${ex}`);  
});

const app = express();
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.use("/api/user", UserRouter());
app.use("/api/milk-bill", MilkBillRoutes());
app.use("/api/milk-entry", MilkEntryRoutes());
app.use("/api/vegetable", VegetableBillRoutes());
app.use("/api/grocery-list", GroceryListRoutes());


const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`Server started at PORT: ${port} | Env: ${process.env.NODE_ENV}`);
});



