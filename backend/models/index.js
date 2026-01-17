import fs from "fs";
import path from "path";
import Sequelize from "sequelize";
import configFile from "../config/config.js";

const env = process.env.NODE_ENV || "development";
const config = configFile[env];


const sequelize = new Sequelize(
  config.database,
  config.username,
  config.password,
  {
    host: config.host,
    dialect: "postgres",
    logging: config.logging || false
  }
);

const models = {};


const modelsDir = new URL("./", import.meta.url); 
const files = fs.readdirSync(modelsDir) 
  .filter(file => file.endsWith(".js") && file !== "index.js");


for (const file of files) {
  const modelImport = await import(new URL(file, modelsDir).href);
  const model = modelImport.default(sequelize, Sequelize.DataTypes);
  models[model.name] = model;
}


Object.keys(models).forEach(modelName => {
  if (models[modelName].associate) {
    models[modelName].associate(models);
  }
});

export { sequelize };
export default models;