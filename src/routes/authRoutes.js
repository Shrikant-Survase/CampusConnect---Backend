
import express from "express";
import { SignUp , SignIn, logout } from '../controller/authController.js'


const router = express.Router();

router.post("/signup", SignUp);
router.post("/signin", SignIn);
router.post('/logout', logout);

export default router;