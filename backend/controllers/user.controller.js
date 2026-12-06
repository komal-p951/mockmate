import User from "../models/user.module.js";
import bcrypt from "bcryptjs";
import httpStatus from "http-status";
import jwt from 'jsonwebtoken';



export const RegisterUser = async (req, res) => {
  try {
    const {name, email, password} = req.body;
    if(!name || !email || !password){
        return res.status(400).json({ message: "All Fields are Required! " });
    }

    const user = await User.findOne({ email });

    if(user){
        return res.status(409).json({ message: "User Already Exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);


    const newUser = new User({
      name: name,
      email: email,
      password: hashedPassword
    });
    await newUser.save();

    return res.status(httpStatus.CREATED).json({ message: "User Registered Successfully!" });

  } catch (error) {
    return res.status(httpStatus.BAD_REQUEST).json({ message: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "All Fields are Required! " });

    const user = await User.findOne({ email });

    if (!user) {
      return res
        .status(httpStatus.NOT_FOUND)
        .json({ message: "user not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(httpStatus.UNAUTHORIZED).json({
        message: "Invalid password",
      });
    }

    const token = jwt.sign({ id: user._id}, process.env.SECRET, {
      expiresIn: "7d",
    });

    user.token = token;
    await user.save();

    return res.status(httpStatus.OK).json({
      message: "User Login Successfully!",
      token: token
    });
  } catch (error) {
    return res.status(httpStatus.UNAUTHORIZED).json({ message: error.message });
  }
};

export const logoutUser = async(req,res) => {
  try {
    
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      return res
        .status(httpStatus.NOT_FOUND)
        .json({ message: "user not found" });
    }

    user.token = "";
    await user.save();
    return res.json({message:"user logout successfully!"});
  } catch (error) {
    return res.status(httpStatus.UNAUTHORIZED).json({ message: error.message });
  }
}

// export const 