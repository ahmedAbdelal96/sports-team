import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import {
  ISportRepository,
  SPORTS_REPOSITORY,
} from '../domain/sport.repository.interface';
import { SportsFilesResolver } from '../infrastructure/sports-files-resolver';

@Injectable()
export class FindOneSportUseCase {
  constructor(
    @Inject(SPORTS_REPOSITORY)
    private readonly sportRepo: ISportRepository,
    private readonly sportsFilesResolver: SportsFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string) {
    try {
      const sport = await this.sportRepo.findById(id);
      if (!sport) {
        throw new NotFoundException('Sport not found');
      }

      return await this.sportsFilesResolver.resolve(sport);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
