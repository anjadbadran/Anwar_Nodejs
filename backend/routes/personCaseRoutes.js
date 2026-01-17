import express from "express";
import db from "../models/index.js";
const { PersonCase } = db;
import authMiddleware from "../middlewares/authMiddleware.js";

const router = express.Router();


router.use(authMiddleware);


router.post("/", async (req, res) => {
  try {
    const personCase = await PersonCase.create(req.body);
    res.status(201).json(personCase);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "حدث خطأ أثناء ربط الفرد بالقضية" });
  }
});


router.get("/", async (req, res) => {
  try {
    const links = await PersonCase.findAll();
    res.json(links);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "حدث خطأ أثناء جلب الروابط" });
  }
});


router.delete("/:id", async (req, res) => {
  try {
    const link = await PersonCase.findByPk(req.params.id);
    if (!link) return res.status(404).json({ message: "الرابط غير موجود" });

    await link.destroy();
    res.json({ message: "تم حذف الرابط بنجاح" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "حدث خطأ أثناء حذف الرابط" });
  }
});

export default router;