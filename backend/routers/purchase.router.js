
import express from "express";
import {
 createPurchaserequest,
 getsellersrequests,
 updatePurchasestatus,
 getmypurchaserequests,
} from "../controller/purchasecontroller.js";


const purchaserouter = express.Router();

purchaserouter.post("/create", createPurchaserequest);
purchaserouter.get("/sellers", getsellersrequests);
purchaserouter.put("/update/:id", updatePurchasestatus);
purchaserouter.get("/myrequests", getmypurchaserequests);
export default purchaserouter;