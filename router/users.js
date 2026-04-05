import express from "express"
const router = express.Router();
import {getUsers, LoginUser, registerUser} from "../controllers/users.js"
import { logoutUser } from "../controllers/users.js";

router.get("/",getUsers)
router.post("/register",registerUser)
router.post("/login",LoginUser)
router.post("/logout",logoutUser)

export default router;