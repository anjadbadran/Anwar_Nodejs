import dotenv from "dotenv";
dotenv.config();

import models, { sequelize } from "./models/index.js";
import { faker } from "@faker-js/faker";

const { User, CaseType, Case, Person, PersonCase } = models;

const clearAndSeed = async () => {
  try {
   
    await sequelize.sync({ force: true }); 
   

    
    const users = await User.bulkCreate([
      { username: "ahmed", password: "123456", role: "admin" },
      { username: "layla", password: "abcdef", role: "user" },
      { username: "sami", password: "password", role: "user" },
    ]);

    
    const caseTypes = await CaseType.bulkCreate([
      { type_name: "جنائي", description: "قضايا جنائية" },
      { type_name: "مدني", description: "قضايا مدنية" },
      { type_name: "إداري", description: "قضايا ادارية" },
    ]);
    

   
    const cases = await Case.bulkCreate([
      { title: "قضية جنائية 1", description: "توضيح القضية", case_date: "2026-01-10", status: "open", typeId: caseTypes[0].id },
      { title: "قضية مدنية 1", description: "توضيح القضية", case_date: "2026-01-12", status: "pending", typeId: caseTypes[1].id },
      { title: "قضية إدارية 1", description: "توضيح القضية", case_date: "2026-01-15", status: "closed", typeId: caseTypes[2].id },
    ]);
    console.log("✅ Cases تم إضافتهم");

   
    const persons = await Person.bulkCreate(
  Array.from({ length: 5 }).map(() => ({
    first_name: faker.person.firstName(),
    last_name: faker.person.lastName(),
    gender: faker.helpers.arrayElement(["ذكر", "أنثى"]),
    birth_date: faker.date.birthdate({ min: 1970, max: 2005, mode: "year" }),
    national_id: faker.string.uuid().slice(0, 10),
    military_number: `M${faker.number.int({ min: 10000, max: 99999 })}`,
    rank: faker.helpers.arrayElement(["جندي", "ملازم", "نقيب", "رائد"]),
  }))
);

    
    const personCases = [];
    for (let i = 0; i < persons.length; i++) {
      for (let j = 0; j < cases.length; j++) {
        
        personCases.push({
          person_id: persons[i].id,
          case_id: cases[j].id,
          role_in_case: faker.helpers.arrayElement(["مدعي", "مدعى عليه", "شاهد"]),
        });
      }
    }
    await PersonCase.bulkCreate(personCases);
    process.exit(0);
  } catch (error) {
    console.error("حدث خطأ أثناء ملء البيانات:", error);
    process.exit(1);
  }
};

clearAndSeed();