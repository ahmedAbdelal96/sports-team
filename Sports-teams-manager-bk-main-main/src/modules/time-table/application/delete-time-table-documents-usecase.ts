import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  ITimeTableRepository,
  TIME_TABLE_REPOSITORY,
} from '../domain/time-table.repository.interface';

@Injectable()
export class DeleteTimeTableDocumentsUseCase {
  constructor(
    @Inject(TIME_TABLE_REPOSITORY)
    private readonly timeTableRepo: ITimeTableRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string, currentUser: CurrentUser, fileLink: string) {
    try {
      const timeTable = await this.timeTableRepo.findById(id);
      if (!timeTable) {
        throw new NotFoundException('TimeTable not found');
      }

      const fileUUID = await this.storageService.getFileUUID(fileLink);

      await this.storageService.deleteItem(
        FilesLocationsEnum.timeTableFiles,
        fileUUID,
      );

      const timeTableDocuments = timeTable.documents.filter(
        (document) => document !== fileUUID,
      );

      await this.timeTableRepo.deleteTimeTableDocuments(id, timeTableDocuments);
      return { message: 'TimeTable document deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
