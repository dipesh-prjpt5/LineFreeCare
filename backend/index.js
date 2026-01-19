import express from "express";
import dotenv from "dotenv";
import Routes from "./src/routes/index.js";
import { ConnectDB } from "./src/config/connectDB.js";

const app = express();

dotenv.config();
app.use(express.json());

app.use("/api", Routes);

app.listen(process.env.PORT, async () => {
  await ConnectDB();
  console.log("Server is running");
});
