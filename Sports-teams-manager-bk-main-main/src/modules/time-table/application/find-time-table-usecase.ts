import { Inject, Injectable } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  ITimeTableRepository,
  TIME_TABLE_REPOSITORY,
} from '../domain/time-table.repository.interface';
import { TimeTableFilesResolver } from '../infrastructure/time-table-files-resolver';
@Injectable()
export class FindTimeTablesUseCase {
  constructor(
    @Inject(TIME_TABLE_REPOSITORY)
    private readonly timeTableRepo: ITimeTableRepository,
    private readonly timeTableFilesResolver: TimeTableFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  // TODO add query type
  async execute(query: any, currentUser: CurrentUser) {
    try {
      const { data, pageCount } = await this.timeTableRepo.findAll(
        query,
        currentUser,
      );

      return {
        data: await Promise.all(
          data.map((timeTable) =>
            this.timeTableFilesResolver.resolve(timeTable),
          ),
        ),
        pageCount,
      };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
