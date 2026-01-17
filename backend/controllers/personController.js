import db from "../models/index.js";
const { Person } = db;


export const getAllPersons = async (req, res) => {
  try {
    const persons = await Person.findAll();
    res.json(persons);
  } catch (error) {
    res.status(500).json({ message: "حدث خطأ أثناء جلب الأفراد" });
  }
};

export const getPersonById = async (req, res) => {
  try {
    const person = await Person.findByPk(req.params.id);
    if (!person) return res.status(404).json({ message: "الفرد غير موجود" });
    res.json(person);
  } catch (error) {
    res.status(500).json({ message: "حدث خطأ أثناء جلب الفرد" });
  }
};

export const createPerson = async (req, res) => {
  try {
    const person = await Person.create(req.body);
    res.status(201).json({ message: "تم إضافة الفرد بنجاح", personId: person.id });
  } catch (error) {
    res.status(500).json({ message: "حدث خطأ أثناء الإضافة " });
  }
};


export const updatePerson = async (req, res) => {
  try {
    const person = await Person.findByPk(req.params.id);
    if (!person) return res.status(404).json({ message: "الفرد غير موجود" });

    await person.update(req.body);
    res.json({ message: "تم التعديل  بنجاح" });
  } catch (error) {
    res.status(500).json({ message: "حدث خطأ أثناء التعديل " });
  }
};


export const deletePerson = async (req, res) => {
  try {
    const person = await Person.findByPk(req.params.id);
    if (!person) return res.status(404).json({ message: " غير موجود" });

    await person.destroy();
    res.json({ message: "تم الحذف  بنجاح" });
  } catch (error) {
    res.status(500).json({ message: "حدث خطأ أثناء الحذف " });
  }
};