import mongoose from "mongoose";


const { Schema } = mongoose;


const userSchema = new Schema({
    name: {
        type: String,
        default: null
        // require:true
    },
    email: {
        type: String,
        default: null
    }
}, { timestamps: true });

const userModel = mongoose.model('user', userSchema);

export default userModel;

