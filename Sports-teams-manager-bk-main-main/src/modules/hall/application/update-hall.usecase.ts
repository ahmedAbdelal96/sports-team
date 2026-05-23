import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import { Hall } from '../domain/hall.entity';
import {
  HALL_REPOSITORY,
  IHallRepository,
} from '../domain/hall.repository.interface';
import { HallsFilesResolver } from '../infrastructure/hall-files-resolver';

@Injectable()
export class UpdateHallUseCase {
  constructor(
    @Inject(HALL_REPOSITORY)
    private readonly hallRepo: IHallRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly hallsFilesResolver: HallsFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(
    id: string,
    input: Hall,
    currentUser: CurrentUser,
    files?: Express.Multer.File[],
  ) {
    try {
      const { id: _, ...rest } = input;

      const hall = await this.hallRepo.findById(id);

      if (!hall) {
        throw new ConflictException({
          message: 'Hall not found',
          fieldErrors: { id: 'Hall not found' },
        });
      }

      const existHall = await this.hallRepo.findByName(rest.name, hall.clubId);

      if (existHall && existHall.id !== id) {
        throw new ConflictException({
          message: 'Hall already exists',
          fieldErrors: { name: 'Hall already exists' },
        });
      }

      if (files) {
        const imagesUUID = await Promise.all(
          files.map((file) =>
            this.storageService.upload(FilesLocationsEnum.hallsFiles, file),
          ),
        );
        rest.images = [...hall.images, ...imagesUUID];
      }

      const updatedHall = await this.hallRepo.update(id, rest);

      return await this.hallsFilesResolver.resolve(updatedHall);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
