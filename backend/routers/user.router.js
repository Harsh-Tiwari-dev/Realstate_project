
import express from "express";
import {
  signup,
  signin,
  sendotp,
  verifyotp,
  signout,
  resetpassword
} from "../controller/auth.controller.js";


const authrouter = express.Router();

authrouter.post("/signup", signup);
authrouter.post("/signin", signin);
authrouter.post("/sendotp", sendotp);
authrouter.post("/verifyotp", verifyotp);
authrouter.post("/resetpassword", resetpassword);
authrouter.post("/signout", signout);
export default authrouter;