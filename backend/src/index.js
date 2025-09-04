import express from "express";
import { ConnectDB } from "./Config/ConnectDB.js";
import cors from "cors";
import dotenv from "dotenv";
import { routes } from "./Routes/Route.js";

dotenv.config();
ConnectDB();
const app = express();
app.use(cors());
const PORT = process.env.PORT;

app.use(express.json());
app.use("/api", routes);

app.listen(PORT, () => {
  console.log(`your server is runing at http://localhost:${PORT}`);
});
