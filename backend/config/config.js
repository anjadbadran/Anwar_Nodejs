

import dotenv from "dotenv";
dotenv.config(); // تحميل متغيرات البيئة من ملف .env

const config = {
development: {
  username: process.env.DB_USERNAME || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "securityDBporject",
  host: process.env.DB_HOST || "127.0.0.1",
  dialect: "postgres",
  logging: false

}
};

export default config;