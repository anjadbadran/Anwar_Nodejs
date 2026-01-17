import express from "express";
import {
  createCase,
  getAllCases,
  getCaseById,
  updateCase,
  deleteCase
} from "../controllers/caseController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();


router.use(authMiddleware);

router.post("/", createCase);

router.get("/", getAllCases);

router.get("/:id", getCaseById);

router.put("/:id", updateCase);

router.delete("/:id", deleteCase);

export default router;