export async function up(queryInterface, Sequelize) {
  await queryInterface.createTable("PersonCases", 
    {
    id: { type: Sequelize.INTEGER, 
      autoIncrement: true,
       primaryKey: true },

    person_id: { type: Sequelize.INTEGER,
       references: { model: "Persons", key: "id" }, 
       allowNull: false },

    case_id: { type: Sequelize.INTEGER, 
      references: { model: "Cases", 
        key: "id" }, 
        allowNull: false },

    role_in_case: { type: Sequelize.STRING },
    
    createdAt: Sequelize.DATE,
    updatedAt: Sequelize.DATE
  });
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.dropTable("PersonCases");
}