export async function up(queryInterface, Sequelize) {
  await queryInterface.bulkInsert('Persons', [
    {
      first_name: 'أحمد',
      last_name: 'العلي',
      gender: 'ذكر',
      birth_date: '1990-05-12',
      national_id: '1234567890',
      military_number: 'M12345',
      rank: 'ملازم',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      first_name: 'ليلى',
      last_name: 'الخطيب',
      gender: 'أنثى',
      birth_date: '1985-09-20',
      national_id: '0987654321',
      military_number: 'M54321',
      rank: 'نقيب',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      first_name: 'سامي',
      last_name: 'يوسف',
      gender: 'ذكر',
      birth_date: '1992-03-08',
      national_id: '1122334455',
      military_number: 'M67890',
      rank: 'جندي',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      first_name: 'هند',
      last_name: 'الحسني',
      gender: 'أنثى',
      birth_date: '1995-07-15',
      national_id: '6677889900',
      military_number: 'M98765',
      rank: 'رائد',
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      first_name: 'مروان',
      last_name: 'الطائي',
      gender: 'ذكر',
      birth_date: '1988-11-30',
      national_id: '5566778899',
      military_number: 'M11223',
      rank: 'ملازم',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ], {});
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.bulkDelete('Persons', null, {});
}