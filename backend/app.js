import express from "express";
import dotenv from "dotenv";
import models, { sequelize } from "./models/index.js";
import userRoutes from "./routes/userRoutes.js";
import personRoutes from "./routes/personRoutes.js";
import caseRoutes from "./routes/caseRoutes.js";
import personCaseRoutes from "./routes/personCaseRoutes.js";
import caseTypeRoutes from "./routes/caseTypeRoutes.js";
import authMiddleware from "./middlewares/authMiddleware.js";
import roleMiddleware from "./middlewares/roleMiddleware.js";
import cors from "cors";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;


app.use(express.json());
app.use(cors());

app.use("/api/users", userRoutes);
app.use("/api/persons", personRoutes);
app.use("/api/cases", caseRoutes);
app.use("/api/person-cases", personCaseRoutes);
app.use("/api/case-types", caseTypeRoutes);

app.get("/", (req, res) => {
  res.send("نظام إدارة القضايا والأفراد يعمل بنجاح ");
});


const startServer = async () => {
  try {
    await sequelize.authenticate(); 
      app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("connecting is feild", error);
  }
};
startServer();

export default app;