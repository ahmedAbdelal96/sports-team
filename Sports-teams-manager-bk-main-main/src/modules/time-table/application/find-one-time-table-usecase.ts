import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import {
  ITimeTableRepository,
  TIME_TABLE_REPOSITORY,
} from '../domain/time-table.repository.interface';
import { TimeTableFilesResolver } from '../infrastructure/time-table-files-resolver';

@Injectable()
export class FindOneTimeTableUseCase {
  constructor(
    @Inject(TIME_TABLE_REPOSITORY)
    private readonly timeTableRepo: ITimeTableRepository,
    private readonly timeTableFilesResolver: TimeTableFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string) {
    try {
      const timeTable = await this.timeTableRepo.findById(id);
      if (!timeTable) {
        throw new NotFoundException('TimeTable not found');
      }

      return await this.timeTableFilesResolver.resolve(timeTable);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
