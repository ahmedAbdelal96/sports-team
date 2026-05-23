import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import {
  FITNESS_SCHEDULE_REPOSITORY,
  IFitnessScheduleRepository,
} from '../domain/fitness-schedule.repository.interface';
import { FitnessScheduleFilesResolver } from '../infrastructure/fitness-schedule-files-resolver';

@Injectable()
export class FindOneFitnessScheduleUseCase {
  constructor(
    @Inject(FITNESS_SCHEDULE_REPOSITORY)
    private readonly fitnessScheduleRepo: IFitnessScheduleRepository,
    private readonly fitnessScheduleFilesResolver: FitnessScheduleFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string) {
    try {
      const fitnessSchedule = await this.fitnessScheduleRepo.findById(id);
      if (!fitnessSchedule) {
        throw new NotFoundException('Fitness Schedule not found');
      }

      return await this.fitnessScheduleFilesResolver.resolve(fitnessSchedule);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
