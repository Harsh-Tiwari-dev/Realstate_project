import express from "express";
import dotenv from "dotenv";
import authrouter from "./routers/auth.router.js";
import connectdb from "./config/db.js";
import cookieParser from "cookie-parser";
import cors from "cors";



dotenv.config(); 
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
); 


const app = express();
app.use(cookieParser());
const PORT = process.env.PORT || 5000;


app.use("/api/auth", authrouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);});
  app.listen(port, () => {
  connectdb();
  console.log("Server started");
});