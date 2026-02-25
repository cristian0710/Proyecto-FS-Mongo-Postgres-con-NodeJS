import { LogEntity, LogSeverityLevel } from "../../entities/log.entity";
import { LogRepository } from "../../repository/log-repository";

interface CheckServiceUseCase {
    execute(url: string):Promise<boolean>
}

type SuccessCallback = () => void;
type ErrorCallback = (error: string) => void;

export class CheckService implements CheckServiceUseCase {

    constructor (
        private readonly logRepository: LogRepository,
        private readonly sucessCallback: SuccessCallback,
        private readonly errorCallback: ErrorCallback
    ) {}


    async execute(url: string): Promise<boolean> {

        try {
            const req = await fetch(url);
            if(!req.ok){
                throw new Error(`Error on check service ${url}`);
            }
            
            const log = new LogEntity({
                message: `Service ${url} working`,
                level: LogSeverityLevel.low,
                origin: 'check-service.ts'
            });
            this.logRepository.saveLog(log);
            this.sucessCallback();
            
            return true;
        } catch (error) {

            const errorMessage = `${error}`
            const log = new LogEntity({
                message: `Service ${url} is not working`,
                level: LogSeverityLevel.high,
                origin: 'check-service.ts'
            });
            this.logRepository.saveLog(log);
            this.errorCallback(errorMessage);

            return false;
        }

    }
}