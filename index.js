import express from "express"
import mongoose from "mongoose";
import { error } from "node:console";
import userModel from "./src/module/user.module.js";
import { createUserController } from "./src/controller/user.controller.js";
import userRouting from "./src/routing/user.routing.js";

const app = express();

app.use(express.json())

const connectDB = async () => {
    try {
        console.log("Esbalished connection...")
        await mongoose.connect('mongodb+srv://your_user_name:your_user_password@cluster0.voeekbq.mongodb.net/practice')
    } catch (error) {
        console.log("ERROR;", error.messsage)
    }
}
connectDB()
    .then(() => console.log("DB Connected"))
    .catch((error) => console.log("CONNECTION FAILD:", error?.message))



// Tetsing API
// Health Check API
app.get('/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend is running 🚀",
        uptime: process.uptime(),
        timestamp: new Date()
    });
});

// POST create user
// http://localhost:3000/user/create-user
app.use('/user', userRouting)

// GET - Data get
app.get('/data-user', async (req, res) => {
    try {
        const response = await userModel.find();
        return res.status(200).json({ status: 200, sucess: true, message: "sucess", data: response })
    } catch (error) {
        console.log(error.message)
        return res.status(500).json({ status: 500, sucess: false, message: "server error", error: error.message })
    }
})

app.listen(3000, () => {
    console.log(`server are runnign on port http://localhost:3000`)
})