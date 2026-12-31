import express from "express";
import { aiPropertySearch } from "../controllers/ai.controller.js";

const aiRouter = express.Router();

aiRouter.post("/search", aiPropertySearch);

export default aiRouter;