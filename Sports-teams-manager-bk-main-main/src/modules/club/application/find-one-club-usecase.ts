import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import {
  CLUB_REPOSITORY,
  IClubRepository,
} from '../domain/club.repository.interface';
import { ClubFilesResolver } from '../infrastructure/club-files-resolver';

@Injectable()
export class FindOneClubUseCase {
  constructor(
    @Inject(CLUB_REPOSITORY)
    private readonly clubRepo: IClubRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly clubFilesResolver: ClubFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string) {
    try {
      const club = await this.clubRepo.findById(id);
      if (!club) {
        throw new NotFoundException('Club not found');
      }

      return await this.clubFilesResolver.resolve(club);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
