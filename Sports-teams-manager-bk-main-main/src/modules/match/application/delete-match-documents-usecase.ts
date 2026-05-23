import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  IMatchRepository,
  MATCH_REPOSITORY,
} from '../domain/match.repository.interface';

@Injectable()
export class DeleteMatchDocumentsUseCase {
  constructor(
    @Inject(MATCH_REPOSITORY)
    private readonly matchRepo: IMatchRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string, currentUser: CurrentUser, fileLink: string) {
    try {
      const match = await this.matchRepo.findById(id);
      if (!match) {
        throw new NotFoundException('Match not found');
      }

      const fileUUID = await this.storageService.getFileUUID(fileLink);

      await this.storageService.deleteItem(
        FilesLocationsEnum.matchesFiles,
        fileUUID,
      );

      const matchDocuments = match.documents.filter(
        (document) => document !== fileUUID,
      );

      await this.matchRepo.deleteMatchDocuments(id, matchDocuments);
      return { message: 'Match document deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
