
import express from "express";
import isauth from "../middlewares/isauth.js";

import {
  getAllPurchases,
  getPurchaseById,
  adminUpdatePurchaseStatus
} from "../controllers/purchasecontroller.js";


import {

} from "../controllers/authcontroller.js";

const router = express.Router();

router.get("/admin/all", isauth, getAllPurchases);
router.get("/admin/:id", isauth, getPurchaseById);
router.put("/admin/:id/status", isauth, adminUpdatePurchaseStatus);

export default router;
