import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import { Profile } from '../domain/profile.entity';
import {
  IProfileRepository,
  PROFILE_REPOSITORY,
} from '../domain/profile.repository.interface';
import { ProfileFilesResolver } from '../infrastructure/profile-files-resolver';

@Injectable()
export class UpdateProfileUseCase {
  constructor(
    @Inject(PROFILE_REPOSITORY)
    private readonly profileRepo: IProfileRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
    private readonly profileFilesResolver: ProfileFilesResolver,
  ) {}

  async execute(
    id: string,
    dto: Profile,
    currentUser: CurrentUser,
    passportFiles?: Express.Multer.File[],
    civilNumberFiles?: Express.Multer.File[],
    birthCertificateFiles?: Express.Multer.File[],
    loanContractFiles?: Express.Multer.File[],
  ) {
    try {
      const { id: _, ...rest } = dto;

      const profile = await this.profileRepo.findById(id);

      if (!profile) {
        throw new ConflictException({
          message: 'Profile not found',
          fieldErrors: { id: 'Profile not found' },
        });
      }

      if (passportFiles && passportFiles.length > 0) {
        const passportImageUUIDs = await Promise.all(
          passportFiles.map(async (file) => {
            return await this.storageService.upload(
              FilesLocationsEnum.usersPassportFiles,
              file,
            );
          }),
        );
        rest.passportFiles = passportImageUUIDs;
      }

      if (birthCertificateFiles && birthCertificateFiles.length > 0) {
        const birthCertificateImageUUIDs = await Promise.all(
          birthCertificateFiles.map(async (file) => {
            return await this.storageService.upload(
              FilesLocationsEnum.usersBirthCertificateFiles,
              file,
            );
          }),
        );
        rest.birthCertificateFiles = birthCertificateImageUUIDs;
      }

      if (loanContractFiles && loanContractFiles.length > 0) {
        const loanContractImageUUIDs = await Promise.all(
          loanContractFiles.map(async (file) => {
            return await this.storageService.upload(
              FilesLocationsEnum.usersLoanContractFiles,
              file,
            );
          }),
        );
        rest.loanContractFiles = loanContractImageUUIDs;
      }

      if (civilNumberFiles && civilNumberFiles.length > 0) {
        const civilNumberImageUUIDs = await Promise.all(
          civilNumberFiles.map(async (file) => {
            return await this.storageService.upload(
              FilesLocationsEnum.usersCivilNumberFiles,
              file,
            );
          }),
        );
        rest.civilNumberFiles = civilNumberImageUUIDs;
      }

      const updatedProfile = await this.profileRepo.update(id, rest);

      return await this.profileFilesResolver.resolve(updatedProfile);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
