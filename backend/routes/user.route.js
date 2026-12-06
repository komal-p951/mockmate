import { Router } from "express";
import { loginUser, logoutUser, RegisterUser } from "../controllers/user.controller.js";
import  {authUser}  from "../middleware/auth.js";


const router = Router()

router.route("/register").post(RegisterUser)
router.route("/login").post(loginUser)
router.route("/logout/:id").patch(logoutUser)

export default router;