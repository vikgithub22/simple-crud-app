import express from "express";
import { createUser, getAllUsers,updateUser, deleteUser } from "../controllers/userController.js";
const router = express.Router();
// @route   GET /api/users
router.get("/", getAllUsers);
// @route   POST /api/users
router.post("/", createUser);
// @route  PUT /api/users/:id
router.put("/:id", updateUser)
// @route  DELETE /api/users/:id
router.delete("/:id", deleteUser);
export default router;