import { Router } from "express";
import userRouter from "../api/User/user.route.js";

export const routes = Router();

routes.use("/users", userRouter);
