import User from "../models/user.module.js";
import jwt from "jsonwebtoken";
import httpStatus from "http-status";

export const authUser = async (req, res, next) => {
  try {
    const token = req.headers.authorization;
    if (!token) {
      return res.status(httpStatus.UNAUTHORIZED).json({ message: "You should be login first!" });
    }
    const decode = jwt.verify(token, process.env.SECRET);
    const user = await User.findOne({
      _id:decode.id,
      token:token
    });
    if (!user) {
      return res.status(httpStatus.UNAUTHORIZED).json({ message: "Access denied!" });
    }

    
    req.user = user;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(httpStatus.UNAUTHORIZED).json({ code: "TOKEN_EXPIRED", message: "Your session has expired. Please log in again." });
    }
    return res.status(httpStatus.UNAUTHORIZED).json({ code: "TOKEN_INVALID", message: "Invalid token" });
  }
};
