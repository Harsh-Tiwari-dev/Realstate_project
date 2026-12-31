import express from "express";
import {
  updateUserRole,
  getAllUsers,
  deleteUser
} from "../controller/adminController.js";


const adminRouter = express.Router();
adminRouter.put("/admin/users/:id/role", isauth,isadmin, updateUserRole);
adminRouter.get("/admin/users", isauth,isadmin, getAllUsers);
adminRouter.delete("/admin/users/:id", isauth,isadmin, deleteUser);

export default adminRouter;