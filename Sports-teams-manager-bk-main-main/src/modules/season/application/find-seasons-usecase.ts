import { Inject, Injectable } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import {
  ISeasonRepository,
  SEASON_REPOSITORY,
} from '../domain/season.repository.interface';

@Injectable()
export class FindSeasonsUseCase {
  constructor(
    @Inject(SEASON_REPOSITORY)
    private readonly seasonRepo: ISeasonRepository,
    private readonly logger: SharedLoggerService,
  ) {}

  // TODO add query type
  async execute(query: any) {
    try {
      const { data, pageCount, ...rest } = await this.seasonRepo.findAll(query);

      return {
        data,
        pageCount,
        ...rest,
      };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
