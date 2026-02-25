import { envs } from "./config/plugins/env.plugin";
import { Server } from "./presentation/server";
import { MongoDataBase } from "./data/mongo";
import "dotenv/config";

//Instanciar el cliente Prisma
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client";


const connectionString = `${process.env.POSTGRES_URL}`;
const adapter = new PrismaPg({ connectionString });

const prisma = new PrismaClient({ adapter });

export { prisma };

(async () => {
  main();
})();

async function main() {
  await MongoDataBase.connect({
    mongoUrl: envs.MONGO_URL,
    dbName: envs.MONGO_DB_NAME,
  });

  //Crear una coleccion = tables, documento = registro
  // const newLog = await LogModel.create({
  //     message: 'Test message desde Mongo 2',
  //     origin: 'App.ts',
  //     level: 'high'
  // });

  // await newLog.save();
  // console.log(newLog);

  // const logs = await LogModel.find();
  // console.log(logs);

//   const newLog = await prisma.logModel.create({
//     data: {
//       level: "HIGH",
//       message: "Test message 5",
//       origin: "App.ts",
//     }
//   });

//   console.log(newLog);

    // const allLogs = await prisma.logModel.findMany({
    //     where: {
    //         level: "LOW"
    //     }
    // });

    // // console.log(allLogs[2]);
    // console.log(allLogs);
    



  Server.start();
  // console.log({email: process.env.MAILER_MAIL});
  // console.log(envs);
}
