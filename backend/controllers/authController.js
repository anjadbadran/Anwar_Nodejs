import jwt from "jsonwebtoken";
import db from "../models/index.js";

const { User } = db;


export const register = async (req, res) => {
  try {
    const { username, password, role } = req.body;

    const existingUser = await User.findOne({ where: { username } });
    if (existingUser) {
      return res.status(400).json({ message: "اسم المستخدم موجود مسبقاً" });
    }

    const user = await User.create({ username, password, role });
    res.status(201).json({ message: "تم إنشاء المستخدم بنجاح", userId: user.id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "حدث خطأ أثناء إنشاء المستخدم" });
  }
};

export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ where: { username } });
    if (!user) return res.status(404).json({ message: "المستخدم غير موجود" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: "كلمة المرور غير صحيحة" });

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ message: "تم تسجيل الدخول بنجاح", token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "حدث خطأ أثناء تسجيل الدخول" });
  }
};