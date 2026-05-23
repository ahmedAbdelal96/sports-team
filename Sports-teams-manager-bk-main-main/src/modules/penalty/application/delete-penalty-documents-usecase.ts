import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  IPenaltyRepository,
  PENALTY_REPOSITORY,
} from '../domain/penalty.repository.interface';

@Injectable()
export class DeletePenaltyDocumentsUseCase {
  constructor(
    @Inject(PENALTY_REPOSITORY)
    private readonly penaltyRepo: IPenaltyRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string, currentUser: CurrentUser, fileLink: string) {
    try {
      const penalty = await this.penaltyRepo.findById(id);
      if (!penalty) {
        throw new NotFoundException('Penalty not found');
      }

      const fileUUID = await this.storageService.getFileUUID(fileLink);

      await this.storageService.deleteItem(
        FilesLocationsEnum.usersPenalties,
        fileUUID,
      );

      const penaltyDocuments = penalty.documents.filter(
        (document) => document !== fileUUID,
      );

      await this.penaltyRepo.deletePenaltyDocuments(id, penaltyDocuments);
      return { message: 'Penalty document deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
