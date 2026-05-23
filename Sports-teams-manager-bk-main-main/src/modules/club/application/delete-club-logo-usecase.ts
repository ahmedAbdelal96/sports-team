import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  CLUB_REPOSITORY,
  IClubRepository,
} from '../domain/club.repository.interface';

@Injectable()
export class DeleteClubLogoUseCase {
  constructor(
    @Inject(CLUB_REPOSITORY)
    private readonly clubRepo: IClubRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string, currentUser: CurrentUser) {
    try {
      const club = await this.clubRepo.findById(id);
      if (!club) {
        throw new NotFoundException('Club not found');
      }

      await this.storageService.deleteItem(
        FilesLocationsEnum.clubsLogos,
        club.logo,
      );

      await this.clubRepo.deleteClubLogo(id);
      return { message: 'Club logo deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
