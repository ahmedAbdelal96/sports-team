import { Inject, Injectable } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';

import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import {
  CLUB_REPOSITORY,
  IClubRepository,
} from '../domain/club.repository.interface';
import { ClubFilesResolver } from '../infrastructure/club-files-resolver';

@Injectable()
export class FindClubsUseCase {
  constructor(
    @Inject(CLUB_REPOSITORY)
    private readonly clubRepo: IClubRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
    private readonly clubFilesResolver: ClubFilesResolver,
  ) {}

  // TODO add query type
  async execute(query: any) {
    try {
      const { data, pageCount } = await this.clubRepo.findAll(query);

      return {
        data: await Promise.all(
          data.map(async (club) => await this.clubFilesResolver.resolve(club)),
        ),
        pageCount,
      };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
