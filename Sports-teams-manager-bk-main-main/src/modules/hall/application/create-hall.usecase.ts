import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { Hall } from '../domain/hall.entity';
import {
  HALL_REPOSITORY,
  IHallRepository,
} from '../domain/hall.repository.interface';
import { HallsFilesResolver } from '../infrastructure/hall-files-resolver';

@Injectable()
export class CreateHallUseCase {
  constructor(
    @Inject(HALL_REPOSITORY)
    private readonly hallRepo: IHallRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly hallsFilesResolver: HallsFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(dto: Hall, files?: Express.Multer.File[]) {
    try {
      const existingHall = await this.hallRepo.findByName(dto.name, dto.clubId);

      if (existingHall) {
        throw new ConflictException({
          message: `Hall already exists`,
          fieldErrors: { name: 'Hall already exists' },
        });
      }

      if (files) {
        const imagesUUID = await Promise.all(
          files.map((file) =>
            this.storageService.upload(FilesLocationsEnum.hallsFiles, file),
          ),
        );
        dto.images = imagesUUID;
      }

      let hall = await this.hallRepo.create(dto);

      hall = await this.hallsFilesResolver.resolve(hall);

      return hall;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
