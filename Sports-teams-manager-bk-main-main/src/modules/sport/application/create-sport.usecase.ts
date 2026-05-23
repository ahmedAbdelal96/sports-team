import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { Sport } from '../domain/sport.entity';
import {
  ISportRepository,
  SPORTS_REPOSITORY,
} from '../domain/sport.repository.interface';
import { SportsFilesResolver } from '../infrastructure/sports-files-resolver';

@Injectable()
export class CreateSportUseCase {
  constructor(
    @Inject(SPORTS_REPOSITORY)
    private readonly sportRepo: ISportRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly sportsFilesResolver: SportsFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(dto: Sport, file?: Express.Multer.File) {
    try {
      const existingSport = await this.sportRepo.findByName(dto.name);

      if (existingSport) {
        throw new ConflictException({
          message: `Sport already exists`,
          fieldErrors: { name: 'Sport already exists' },
        });
      }

      if (file) {
        const logo = await this.storageService.upload(
          FilesLocationsEnum.sportsLogos,
          file,
        );
        dto.logo = logo;
      }

      let sport = await this.sportRepo.create(dto);

      sport = await this.sportsFilesResolver.resolve(sport);

      return sport;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
