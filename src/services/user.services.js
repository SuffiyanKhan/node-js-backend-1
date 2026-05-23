import userModel from "../module/user.module.js";

export const createUserServices = async (payload) => {
    try {
        const response = await userModel.create(payload);
        return response
    } catch (error) {
        throw error;
    }
}