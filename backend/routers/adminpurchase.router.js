
import express from "express";
import isauth from "../middlewares/isauth.js";

import {
  getAllPurchases,
  getPurchaseById,
  adminUpdatePurchaseStatus
} from "../controllers/purchasecontroller.js";


import {

} from "../controllers/authcontroller.js";

const adminPurchaseRouter = express.Router();

adminPurchaseRouter.get("/admin/all", isauth, getAllPurchases);
adminPurchaseRouter.get("/admin/:id", isauth, getPurchaseById);
adminPurchaseRouter.put("/admin/:id/status", isauth, adminUpdatePurchaseStatus);

export default adminPurchaseRouter;
