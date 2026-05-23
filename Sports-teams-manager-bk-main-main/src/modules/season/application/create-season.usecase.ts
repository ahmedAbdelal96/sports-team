import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { Season } from '../domain/season.entity';
import {
  ISeasonRepository,
  SEASON_REPOSITORY,
} from '../domain/season.repository.interface';

@Injectable()
export class CreateSeasonUseCase {
  constructor(
    @Inject(SEASON_REPOSITORY)
    private readonly seasonRepo: ISeasonRepository,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(dto: Season) {
    try {
      if (dto.startDate > dto.endDate) {
        throw new ConflictException({
          message: `Start date must be before end date`,
          fieldErrors: {
            startDate: 'Start date must be before end date',
            endDate: 'End date must be after start date',
          },
        });
      }

      const foundName = await this.seasonRepo.findByName(dto.name);

      if (foundName) {
        throw new ConflictException({
          message: `Season name already exists`,
        });
      }

      const existingSeason = await this.seasonRepo.findBetweenDates(
        dto.startDate,
        dto.endDate,
      );

      if (existingSeason.length > 0) {
        throw new ConflictException({
          message: `Season already exists between ${dto.startDate} and ${dto.endDate}`,
          fieldErrors: {},
        });
      }

      let season = await this.seasonRepo.create(dto);

      return season;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
