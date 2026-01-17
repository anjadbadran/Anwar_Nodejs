export default (sequelize, DataTypes) => {
  const Case = sequelize.define(
    "Case",
    {
      id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      title: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      case_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      status: {
        type: DataTypes.ENUM("open", "closed", "pending"),
        defaultValue: "open",
      },
      typeId: {
        type: DataTypes.INTEGER,
        allowNull: false, 
      },
    },
    {
      tableName: "cases", 
      timestamps: true,   
    }
  );

  
  Case.associate = (models) => {
    
    Case.belongsToMany(models.Person, {
      through: models.PersonCase,
      foreignKey: "case_id",
      otherKey: "person_id",
      as: "persons",
    });

    Case.belongsTo(models.CaseType, {
      foreignKey: "typeId",
      as: "caseType",
    });
  };

  return Case;
};