import db from "../models/index.js";
const { Case, Person, PersonCase, CaseType } = db;


export const createCase = async (req, res) => {
  try {
    const newCase = await Case.create(req.body);
    res.status(201).json(newCase);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "حدث خطأ أثناء إنشاء القضية" });
  }
};

export const getAllCases = async (req, res) => {
  try {
    const cases = await Case.findAll({
      include: [
        { model: Person, as: "persons", through: { attributes: ["role_in_case"] } },
        { model: CaseType, as: "caseType" }
      ]
    });
    res.json(cases);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "حدث خطأ أثناء جلب القضايا" });
  }
};

export const getCaseById = async (req, res) => {
  try {
    const _case = await Case.findByPk(req.params.id, {
      include: [
        { model: Person, as: "persons", through: { attributes: ["role_in_case"] } },
        { model: CaseType, as: "caseType" }
      ]
    });
    if (!_case) return res.status(404).json({ message: "القضية غير موجودة" });
    res.json(_case);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "حدث خطأ أثناء جلب القضية" });
  }
};

export const updateCase = async (req, res) => {
  try {
    const _case = await Case.findByPk(req.params.id);
    if (!_case) return res.status(404).json({ message: "القضية غير موجودة" });

    await _case.update(req.body);
    res.json({ message: "تم تعديل القضية بنجاح" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "حدث خطأ أثناء تعديل القضية" });
  }
};


export const deleteCase = async (req, res) => {
  try {
    const _case = await Case.findByPk(req.params.id);
    if (!_case) return res.status(404).json({ message: "القضية غير موجودة" });

    await _case.destroy();
    res.json({ message: "تم حذف القضية بنجاح" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "حدث خطأ أثناء حذف القضية" });
  }
};