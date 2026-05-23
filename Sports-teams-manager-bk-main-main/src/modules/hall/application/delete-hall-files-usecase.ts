import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  HALL_REPOSITORY,
  IHallRepository,
} from '../domain/hall.repository.interface';

@Injectable()
export class DeleteHallFileUseCase {
  constructor(
    @Inject(HALL_REPOSITORY)
    private readonly hallRepo: IHallRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string, currentUser: CurrentUser, fileLink: string) {
    try {
      const hall = await this.hallRepo.findById(id);
      if (!hall) {
        throw new NotFoundException('Hall not found');
      }

      const fileUUID = await this.storageService.getFileUUID(fileLink);

      await this.storageService.deleteItem(
        FilesLocationsEnum.hallsFiles,
        fileUUID,
      );

      const hallImages = hall.images.filter((image) => image !== fileUUID);

      await this.hallRepo.deleteHallImages(id, hallImages);
      return { message: 'Hall file deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
