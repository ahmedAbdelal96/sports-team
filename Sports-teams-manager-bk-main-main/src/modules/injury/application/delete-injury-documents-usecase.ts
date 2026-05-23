import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  IInjuryRepository,
  INJURY_REPOSITORY,
} from '../domain/injury.repository.interface';

@Injectable()
export class DeleteInjuryDocumentsUseCase {
  constructor(
    @Inject(INJURY_REPOSITORY)
    private readonly injuryRepo: IInjuryRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string, currentUser: CurrentUser, fileLink: string) {
    try {
      const injury = await this.injuryRepo.findById(id);
      if (!injury) {
        throw new NotFoundException('Injury not found');
      }

      const fileUUID = await this.storageService.getFileUUID(fileLink);

      await this.storageService.deleteItem(
        FilesLocationsEnum.usersInjuries,
        fileUUID,
      );

      const injuryDocuments = injury.documents.filter(
        (document) => document !== fileUUID,
      );

      await this.injuryRepo.deleteInjuryDocuments(id, injuryDocuments);
      return { message: 'Injury document deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
