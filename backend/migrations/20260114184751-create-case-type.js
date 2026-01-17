export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("case_types", {
    id: {
      type: Sequelize.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    type_name: { type: Sequelize.STRING, 
      allowNull: false, 
      unique: true },

    description: { type: Sequelize.TEXT, 
      allowNull: true },
      
    createdAt: Sequelize.DATE,
    updatedAt: Sequelize.DATE,
  });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable("case_types");
}