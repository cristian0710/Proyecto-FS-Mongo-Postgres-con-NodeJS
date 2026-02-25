import { CheckService } from "../domain/use-cases/checks/check-service";
import { CronService } from "./cron/cron-service";
import { LogRepositoryImplements } from "../infrastructure/repositores/log.repository-impl";
import { FliesSystemDatasources } from "../infrastructure/datasources/file-system.datasources";
import { EmailService } from "./email/email.service";
import { SendEmailLogs } from "../domain/use-cases/email/send-email-logs";
import { MongoLogDatasource } from "../infrastructure/datasources/mongo-log.datasource";
import { LogSeverityLevel } from "../domain/entities/log.entity";
import { PostgresLogDatasource } from "../infrastructure/datasources/postgres-log.datasource";
import { CheckServiceMultiple } from "../domain/use-cases/checks/check-services-multiple";

// const fileSystemLogRepository = new LogRepositoryImplements(
//   new FliesSystemDatasources(),
// );

const fsLogRepository = new LogRepositoryImplements(
  new FliesSystemDatasources(),
);

const postgresLogRepository = new LogRepositoryImplements(
  new PostgresLogDatasource(),
);

const mongoLogRepository = new LogRepositoryImplements(
  new MongoLogDatasource(),
);

const emailSErvice = new EmailService();

export class Server {
  public static async start() {
    console.log("Server started...");
    const url = "https://google.com.co";

    //Mandar Email
    // const emailService = new EmailService(fileSystemLogRepository);
    // emailService.sendEmailWhithFileSystemLogs(['cdm0710@hotmail.com', 'cdm0710@gmail.com']);

    // new SendEmailLogs(emailSErvice, fileSystemLogRepository).execute(['cdm0710@hotmail.com', 'cdm0710@gmail.com'])

    

    // CronService.createJob("*/5 * * * * *", () => {
    //   new CheckService(
    //     logRepository,
    //     () => console.log(`${url} ok`),
    //     (error) => console.log(error),
    //   ).execute(url);
    //   // new CheckService().execute('http://localhost:3000/posts');
    // });

    CronService.createJob("*/5 * * * * *", () => {
      new CheckServiceMultiple(
        [fsLogRepository, postgresLogRepository, mongoLogRepository],
        () => console.log(`${url} ok`),
        (error) => console.log(error),
      ).execute(url);
      // new CheckService().execute('http://localhost:3000/posts');
    });

    // const logs = await logRepository.getLogs(LogSeverityLevel.low);
    // console.log(logs);
    
  }
}
