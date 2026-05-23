import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  IRegulationsAndLawsRepository,
  REGULATIONS_AND_LAWS_REPOSITORY,
} from '../domain/regulations.repository.interface';

@Injectable()
export class DeleteRegulationsAndLawsDocumentsUseCase {
  constructor(
    @Inject(REGULATIONS_AND_LAWS_REPOSITORY)
    private readonly regulationsRepo: IRegulationsAndLawsRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string, currentUser: CurrentUser, fileLink: string) {
    try {
      const regulationsAndLaws = await this.regulationsRepo.findById(id);
      if (!regulationsAndLaws) {
        throw new NotFoundException('Regulations and Laws not found');
      }

      const fileUUID = await this.storageService.getFileUUID(fileLink);

      await this.storageService.deleteItem(
        FilesLocationsEnum.regulationsAndLawsFiles,
        fileUUID,
      );

      const regulationsAndLawsDocuments = regulationsAndLaws.documents.filter(
        (document) => document !== fileUUID,
      );

      await this.regulationsRepo.deleteRegulationsAndLawsDocuments(
        id,
        regulationsAndLawsDocuments,
      );
      return { message: 'Regulations and Laws document deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
