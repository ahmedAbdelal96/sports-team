import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { Club } from '../domain/club.entity';
import {
  CLUB_REPOSITORY,
  IClubRepository,
} from '../domain/club.repository.interface';

@Injectable()
export class CreateClubUseCase {
  constructor(
    @Inject(CLUB_REPOSITORY)
    private readonly clubRepo: IClubRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(dto: Club, file?: Express.Multer.File) {
    try {
      const existingClub = await this.clubRepo.findByName(dto.name);

      if (existingClub) {
        throw new ConflictException({
          message: `Club already exists`,
          fieldErrors: { name: 'Club already exists' },
        });
      }

      if (file) {
        const logo = await this.storageService.upload(
          FilesLocationsEnum.clubsLogos,
          file,
        );
        dto.logo = logo;
      }

      let club = await this.clubRepo.create(dto);

      return club;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
