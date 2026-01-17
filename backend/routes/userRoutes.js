import express from "express"; // <--- هذا مفقود
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUserRole,
  deleteUser,
  login
} from "../controllers/userController.js";

const router = express.Router();

router.post("/login", login);
router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.post("/", createUser);
router.put("/:id/role", updateUserRole);
router.delete("/:id", deleteUser);

export default router;