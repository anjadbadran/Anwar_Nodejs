import { DataTypes } from "sequelize";

export default (sequelize) => {
  const Person = sequelize.define(
    "Person",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      first_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      last_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      gender: {
        type: DataTypes.ENUM("ذكر", "أنثى"),
        allowNull: false,
      },
      birth_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      national_id: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      military_number: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      rank: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      tableName: "Persons",
      timestamps: true,
    }
  );

  return Person;
};