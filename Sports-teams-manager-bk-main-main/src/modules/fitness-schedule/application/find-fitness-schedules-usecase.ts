import { Inject, Injectable } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  FITNESS_SCHEDULE_REPOSITORY,
  IFitnessScheduleRepository,
} from '../domain/fitness-schedule.repository.interface';
import { FitnessScheduleFilesResolver } from '../infrastructure/fitness-schedule-files-resolver';

@Injectable()
export class FindFitnessSchedulesUseCase {
  constructor(
    @Inject(FITNESS_SCHEDULE_REPOSITORY)
    private readonly fitnessScheduleRepo: IFitnessScheduleRepository,
    private readonly fitnessScheduleFilesResolver: FitnessScheduleFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  // TODO add query type
  async execute(query: any, currentUser: CurrentUser) {
    try {
      const {
        data,
        pageCount,
        activeSchedules,
        completedSchedules,
        upcomingSchedules,
        uniqueUsers,
      } = await this.fitnessScheduleRepo.findAll(query, currentUser);

      return {
        data: await Promise.all(
          data.map((fitnessSchedule) =>
            this.fitnessScheduleFilesResolver.resolve(fitnessSchedule),
          ),
        ),
        pageCount,
        activeSchedules,
        completedSchedules,
        upcomingSchedules,
        uniqueUsers,
      };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
