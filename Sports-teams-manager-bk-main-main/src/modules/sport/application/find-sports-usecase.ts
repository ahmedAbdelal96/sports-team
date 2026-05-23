import { Inject, Injectable } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';

import {
  ISportRepository,
  SPORTS_REPOSITORY,
} from '../domain/sport.repository.interface';
import { SportsFilesResolver } from '../infrastructure/sports-files-resolver';
@Injectable()
export class FindSportsUseCase {
  constructor(
    @Inject(SPORTS_REPOSITORY)
    private readonly sportRepo: ISportRepository,
    private readonly sportsFilesResolver: SportsFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  // TODO add query type
  async execute(query: any) {
    try {
      const { data, pageCount } = await this.sportRepo.findAll(query);

      return {
        data: await Promise.all(
          data.map((sport) => this.sportsFilesResolver.resolve(sport)),
        ),
        pageCount,
      };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
