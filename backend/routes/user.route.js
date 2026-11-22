import { Router } from "express";
import { loginUser, RegisterUser } from "../controllers/user.controller.js";
import  {authUser}  from "../middleware/auth.js";


const router = Router()

router.route("/register").post(RegisterUser)
router.route("/login").post(loginUser)


export default router