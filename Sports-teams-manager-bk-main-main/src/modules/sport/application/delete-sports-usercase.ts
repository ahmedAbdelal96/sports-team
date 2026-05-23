import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  ISportRepository,
  SPORTS_REPOSITORY,
} from '../domain/sport.repository.interface';

@Injectable()
export class DeleteSportsUseCase {
  constructor(
    @Inject(SPORTS_REPOSITORY)
    private readonly sportRepo: ISportRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(ids: string[], currentUser: CurrentUser) {
    try {
      const sports = await this.sportRepo.findByIds(ids);
      if (!sports) {
        throw new NotFoundException('Sports not found');
      }

      for (const sport of sports) {
        const canDelete = await this.sportRepo.canDeleteSport(sport.id);
        if (!canDelete) {
          throw new BadRequestException('Sport has dependencies');
        }
        await this.storageService.deleteItem(
          FilesLocationsEnum.sportsLogos,
          sport.logo,
        );
      }

      await this.sportRepo.deleteByIds(ids);
      return { message: 'Sports deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
