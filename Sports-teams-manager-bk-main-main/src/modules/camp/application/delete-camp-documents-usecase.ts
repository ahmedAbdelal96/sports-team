import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  CAMP_REPOSITORY,
  ICampRepository,
} from '../domain/camp.repository.interface';

@Injectable()
export class DeleteCampDocumentsUseCase {
  constructor(
    @Inject(CAMP_REPOSITORY)
    private readonly campRepo: ICampRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string, currentUser: CurrentUser, fileLink: string) {
    try {
      const camp = await this.campRepo.findById(id);
      if (!camp) {
        throw new NotFoundException('Camp not found');
      }

      const fileUUID = await this.storageService.getFileUUID(fileLink);

      await this.storageService.deleteItem(
        FilesLocationsEnum.campFiles,
        fileUUID,
      );

      const campDocuments = camp.documents.filter(
        (document) => document !== fileUUID,
      );

      await this.campRepo.deleteCampDocuments(id, campDocuments);
      return { message: 'Camp document deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
