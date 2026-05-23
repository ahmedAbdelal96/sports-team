import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { CurrentUser } from 'src/types/current-user.interface';

import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { Season } from '../domain/season.entity';
import {
  ISeasonRepository,
  SEASON_REPOSITORY,
} from '../domain/season.repository.interface';

@Injectable()
export class UpdateSeasonUseCase {
  constructor(
    @Inject(SEASON_REPOSITORY)
    private readonly seasonRepo: ISeasonRepository,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string, input: Season, currentUser: CurrentUser) {
    try {
      const { id: _, ...rest } = input;

      const season = await this.seasonRepo.findById(id);

      if (!season) {
        throw new ConflictException({
          message: 'Season not found',
          fieldErrors: { id: 'Season not found' },
        });
      }

      const foundName = await this.seasonRepo.findByName(rest.name);

      if (foundName && foundName.id !== id) {
        throw new ConflictException({
          message: `Season name already exists`,
        });
      }

      if (rest.startDate > rest.endDate) {
        throw new ConflictException({
          message: `Start date must be before end date`,
          fieldErrors: {
            startDate: 'Start date must be before end date',
            endDate: 'End date must be after start date',
          },
        });
      }

      const existPeriod = await this.seasonRepo.findBetweenDates(
        new Date(rest.startDate),
        new Date(rest.endDate),
      );

      if (existPeriod.length > 0 && existPeriod[0].id !== id) {
        throw new ConflictException({
          message: 'Season period already exists',
          fieldErrors: { period: 'Season period already exists' },
        });
      }

      const updatedSeason = await this.seasonRepo.update(id, rest);

      return updatedSeason;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
