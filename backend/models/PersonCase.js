export default (sequelize, DataTypes) => {
  const PersonCase = sequelize.define(
    "PersonCase",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      person_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      case_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      role_in_case: {
        type: DataTypes.STRING,
        allowNull: true,
      },
    },
    {
      tableName: "person_cases", 
      timestamps: true,         
    }
  );

  return PersonCase;
};