import { Inject, Injectable } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import {
  FITNESS_SCHEDULE_REPOSITORY,
  IFitnessScheduleRepository,
} from '../domain/fitness-schedule.repository.interface';
import { FitnessScheduleFilesResolver } from '../infrastructure/fitness-schedule-files-resolver';

@Injectable()
export class FindFitnessSchedulesByUserIdUseCase {
  constructor(
    @Inject(FITNESS_SCHEDULE_REPOSITORY)
    private readonly fitnessScheduleRepo: IFitnessScheduleRepository,
    private readonly fitnessScheduleFilesResolver: FitnessScheduleFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(userId: string) {
    try {
      const fitnessSchedules =
        await this.fitnessScheduleRepo.findByUserId(userId);

      return await Promise.all(
        fitnessSchedules.map((fitnessSchedule) =>
          this.fitnessScheduleFilesResolver.resolve(fitnessSchedule),
        ),
      );
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
