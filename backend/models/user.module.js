import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength:3
    },
    password: {
        type: String,
        required: true,
        minlength: 5
    },
    email: {
        type: String,
        required: true,
        minlength: 5,
        trim: true
    },
    profileImage: {
        type: String,
        default: "user.webp"
    },

    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },
    experienceLevel: {
      type: String,
      enum: ["Fresher", "Junior", "Mid", "Senior"],
      default: "Fresher",
    },
    token:{
        type:String,
    }
},{ timestamps: true })

const User = mongoose.model("User", userSchema);
export default User;