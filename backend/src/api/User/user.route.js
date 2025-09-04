import { Router } from "express";
import { createuser, deleteuser, getusers, updateuser } from "./user.controller.js";

const userRouter = Router();

userRouter.get("/get-users", getusers);
userRouter.post("/create-user", createuser);
userRouter.delete("/delete-user/:id", deleteuser);
userRouter.put("/update-user/:id", updateuser);

export default userRouter;
