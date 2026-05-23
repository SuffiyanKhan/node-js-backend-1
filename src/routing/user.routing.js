import express from "express";
import { createUserController } from "../controller/user.controller.js";


const userRouting =express.Router();

userRouting.post('/create-user', createUserController)

export default userRouting