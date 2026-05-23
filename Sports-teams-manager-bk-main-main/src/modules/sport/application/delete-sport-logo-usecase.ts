import { Inject, Injectable, NotFoundException } from '@nestjs/common';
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
export class DeleteSportLogoUseCase {
  constructor(
    @Inject(SPORTS_REPOSITORY)
    private readonly sportRepo: ISportRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string, currentUser: CurrentUser) {
    try {
      const sport = await this.sportRepo.findById(id);
      if (!sport) {
        throw new NotFoundException('Sport not found');
      }

      await this.storageService.deleteItem(
        FilesLocationsEnum.sportsLogos,
        sport.logo,
      );

      await this.sportRepo.deleteSportLogo(id);
      return { message: 'Sport logo deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
