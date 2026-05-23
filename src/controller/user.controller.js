import userModel from "../module/user.module.js";
import { createUserServices } from "../services/user.services.js";

export const createUserController = async (req, res) => {
    try {
        const response = await createUserServices(req.body)
        return res.status(200).json({ status: 200, sucess: true, message: "sucess", data: response })
    } catch (error) {
        console.log(error.message)
        return res.status(500).json({ status: 500, sucess: false, message: "server error", error: error.message })
    }
}