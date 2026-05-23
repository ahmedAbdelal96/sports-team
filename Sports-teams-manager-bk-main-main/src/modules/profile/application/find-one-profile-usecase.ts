import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import {
  IProfileRepository,
  PROFILE_REPOSITORY,
} from '../domain/profile.repository.interface';
import { ProfileFilesResolver } from '../infrastructure/profile-files-resolver';
@Injectable()
export class FindOneProfileUseCase {
  constructor(
    @Inject(PROFILE_REPOSITORY)
    private readonly profileRepo: IProfileRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly profileFilesResolver: ProfileFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string) {
    try {
      const profile = await this.profileRepo.findByUserId(id);
      if (!profile) {
        throw new NotFoundException('Profile not found');
      }

      return await this.profileFilesResolver.resolve(profile);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
