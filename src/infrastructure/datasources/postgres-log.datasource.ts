import { LogDatasource } from "../../domain/datasources/log.datasource";
import { LogEntity, LogSeverityLevel } from "../../domain/entities/log.entity";

//Instanciar el cliente Prisma
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, SeverityLevel } from "../../generated/prisma/client";

const connectionString = `${process.env.POSTGRES_URL}`;
const adapter = new PrismaPg({ connectionString });

const prisma = new PrismaClient({ adapter });

export { prisma };

const severityEnum = {
    low: SeverityLevel.LOW,            //SeverityLevel se toma del enum schema.prisma
    medium: SeverityLevel.MEDIUM,       //SeverityLevel se toma del enum schema.prisma
    high: SeverityLevel.HIGH            //SeverityLevel se toma del enum schema.prisma
}

export class PostgresLogDatasource implements LogDatasource {
    
  async saveLog(log: LogEntity): Promise<void> {

    const levelLog = severityEnum[log.level]
  
    const newLog = await prisma.logModel.create({
      data: {
        message: log.message,
        origin: log.origin,
        level: levelLog
      },
    });
  }

  async getLogs(severityLevel: LogSeverityLevel): Promise<LogEntity[]> {

    const levelLog = severityEnum[severityLevel]
    
    const allLogs = await prisma.logModel.findMany({
      where: {
        level: levelLog,
      },
    });

    return allLogs.map( postgresLog => LogEntity.fromObject(postgresLog));
  }
}
