import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  ISeasonRepository,
  SEASON_REPOSITORY,
} from '../domain/season.repository.interface';

@Injectable()
export class DeleteSeasonsUseCase {
  constructor(
    @Inject(SEASON_REPOSITORY)
    private readonly seasonRepo: ISeasonRepository,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(ids: string[], currentUser: CurrentUser) {
    try {
      const seasons = await this.seasonRepo.findByIds(ids);
      if (!seasons) {
        throw new NotFoundException('Seasons not found');
      }

      for (const season of seasons) {
        const canDelete = await this.seasonRepo.canDeleteSeason(season.id);
        if (!canDelete) {
          throw new BadRequestException('Season has dependencies');
        }
      }

      await this.seasonRepo.deleteByIds(ids);
      return { message: 'Seasons deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
