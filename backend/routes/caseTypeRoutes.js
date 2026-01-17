import express from "express";
import { createCaseType, getAllCaseTypes } from "../controllers/caseTypeController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, roleMiddleware("admin"), createCaseType);
router.get("/", authMiddleware, getAllCaseTypes);

export default router;