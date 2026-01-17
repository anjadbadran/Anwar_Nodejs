import express from "express";
import {
  createPerson,
  getAllPersons,
  getPersonById,
  updatePerson,
  deletePerson
} from "../controllers/personController.js";
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();
router.use(authMiddleware);
router.post("/", createPerson);
router.get("/", getAllPersons);
router.get("/:id", getPersonById);
router.put("/:id", updatePerson);
router.delete("/:id", deletePerson);

export default router;