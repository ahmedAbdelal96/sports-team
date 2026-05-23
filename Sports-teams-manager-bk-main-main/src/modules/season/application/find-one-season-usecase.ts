import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import {
  ISeasonRepository,
  SEASON_REPOSITORY,
} from '../domain/season.repository.interface';

@Injectable()
export class FindOneSeasonUseCase {
  constructor(
    @Inject(SEASON_REPOSITORY)
    private readonly seasonRepo: ISeasonRepository,

    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string) {
    try {
      const season = await this.seasonRepo.findById(id);
      if (!season) {
        throw new NotFoundException('Season not found');
      }

      return season;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
