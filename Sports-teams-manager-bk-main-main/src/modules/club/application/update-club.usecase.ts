import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import { Club } from '../domain/club.entity';
import {
  CLUB_REPOSITORY,
  IClubRepository,
} from '../domain/club.repository.interface';
import { ClubFilesResolver } from '../infrastructure/club-files-resolver';

@Injectable()
export class UpdateClubUseCase {
  constructor(
    @Inject(CLUB_REPOSITORY)
    private readonly clubRepo: IClubRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
    private readonly clubFilesResolver: ClubFilesResolver,
  ) {}

  async execute(
    id: string,
    input: Club,
    currentUser: CurrentUser,
    file?: Express.Multer.File,
  ) {
    try {
      const { id: dumpId, ...rest } = input;

      const club = await this.clubRepo.findById(id);

      if (!club) {
        throw new ConflictException({
          message: 'Club not found',
          fieldErrors: { id: 'Club not found' },
        });
      }

      const existClub = await this.clubRepo.findByName(rest.name);

      if (existClub && existClub.id !== id) {
        throw new ConflictException({
          message: 'Club already exists',
          fieldErrors: { name: 'Club already exists' },
        });
      }

      if (file) {
        if (club.logo) {
          await this.storageService.deleteItem(
            FilesLocationsEnum.clubsLogos,
            club.logo,
          );
        }
        const logo = await this.storageService.upload(
          FilesLocationsEnum.clubsLogos,
          file,
        );
        rest.logo = logo;
      }

      const updatedClub = await this.clubRepo.update(id, rest);

      return await this.clubFilesResolver.resolve(updatedClub);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
