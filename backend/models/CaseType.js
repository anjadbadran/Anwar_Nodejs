import { DataTypes } from "sequelize";

export default (sequelize) => {
  const CaseType = sequelize.define(
    "CaseType",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      type_name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      tableName: "case_types",
      timestamps: true,
    }
  );

 
  CaseType.associate = (models) => {
    CaseType.hasMany(models.Case, {
      foreignKey: "typeId", 
      as: "cases",        
    });
  };

  return CaseType;
};