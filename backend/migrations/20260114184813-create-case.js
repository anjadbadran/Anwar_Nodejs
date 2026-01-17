export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("cases", {
    id: { type: Sequelize.INTEGER,
       autoIncrement: true, 
       primaryKey: true },

    title: { type: Sequelize.STRING, 
      allowNull: false },

    description: { type: Sequelize.TEXT, 
      allowNull: true },

    case_date: { type: Sequelize.DATEONLY,
       allowNull: false },

    status: { type: Sequelize.ENUM("open", "closed", "pending"), 
      defaultValue: "open" },
    typeId: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: { model: "case_types", key: "id" },
      onUpdate: "CASCADE",
      onDelete: "RESTRICT",
    },
    createdAt: Sequelize.DATE,
    updatedAt: Sequelize.DATE,
  });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable("cases");
}