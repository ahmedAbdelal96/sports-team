import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import { Sport } from '../domain/sport.entity';
import {
  ISportRepository,
  SPORTS_REPOSITORY,
} from '../domain/sport.repository.interface';
import { SportsFilesResolver } from '../infrastructure/sports-files-resolver';

@Injectable()
export class UpdateSportUseCase {
  constructor(
    @Inject(SPORTS_REPOSITORY)
    private readonly sportRepo: ISportRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly sportsFilesResolver: SportsFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(
    id: string,
    input: Sport,
    currentUser: CurrentUser,
    file?: Express.Multer.File,
  ) {
    try {
      const { id: dumpId, ...rest } = input;

      const sport = await this.sportRepo.findById(id);

      if (!sport) {
        throw new ConflictException({
          message: 'Sport not found',
          fieldErrors: { id: 'Sport not found' },
        });
      }

      const existSport = await this.sportRepo.findByName(rest.name);

      if (existSport && existSport.id !== id) {
        throw new ConflictException({
          message: 'Sport already exists',
          fieldErrors: { name: 'Sport already exists' },
        });
      }

      if (file) {
        if (sport.logo) {
          await this.storageService.deleteItem(
            FilesLocationsEnum.sportsLogos,
            sport.logo,
          );
        }
        const logo = await this.storageService.upload(
          FilesLocationsEnum.sportsLogos,
          file,
        );
        rest.logo = logo;
      }

      const updatedSport = await this.sportRepo.update(id, rest);

      return await this.sportsFilesResolver.resolve(updatedSport);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
