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
  CLUB_REPOSITORY,
  IClubRepository,
} from '../domain/club.repository.interface';

@Injectable()
export class DeleteClubsUseCase {
  constructor(
    @Inject(CLUB_REPOSITORY)
    private readonly clubRepo: IClubRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(ids: string[], currentUser: CurrentUser) {
    try {
      const clubs = await this.clubRepo.findByIds(ids);
      if (!clubs) {
        throw new NotFoundException('Clubs not found');
      }

      for (const club of clubs) {
        const canDelete = await this.clubRepo.canDeleteClub(club.id);
        if (!canDelete) {
          throw new BadRequestException('Club has dependencies');
        }
        await this.storageService.deleteItem(
          FilesLocationsEnum.clubsLogos,
          club.logo,
        );
      }

      await this.clubRepo.deleteByIds(ids);
      return { message: 'Clubs deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
