import express from "express";
import {
  updateUserRole,
  getAllUsers,
  deleteUser
} from "../controller/adminController.js";


const router = express.Router();
router.put("/admin/users/:id/role", isauth,isadmin, updateUserRole);
router.get("/admin/users", isauth,isadmin, getAllUsers);
router.delete("/admin/users/:id", isauth,isadmin, deleteUser);

export default router;