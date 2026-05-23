import userModel from "../module/user.module";

export const createUserServices = async (payload) => {
    try {
        const response = await userModel.create(payload);
        return response
    } catch (error) {
        throw error;
    }
}