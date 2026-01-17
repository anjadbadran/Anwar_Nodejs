import db from "../models/index.js";
const { CaseType } = db;


export const createCaseType = async (req, res) => {
  try {
    const caseType = await CaseType.create(req.body);
    res.status(201).json(caseType);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "حدث خطأ أثناء إنشاء نوع القضية" });
  }
};

export const getAllCaseTypes = async (req, res) => {
  try {
    const types = await CaseType.findAll();
    res.json(types);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "حدث خطأ أثناء جلب أنواع القضايا" });
  }
};