import { Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { Profile } from '../domain/profile.entity';

@Injectable()
export class ProfileFilesResolver {
  constructor(
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
  ) {}

  async resolve(profile: Profile): Promise<Profile> {
    if (profile.user) {
      if (profile.user.avatar) {
        profile.user.avatar = await this.storageService.getFileLink(
          FilesLocationsEnum.usersAvatars,
          profile.user.avatar,
        );
      }

      if (
        profile.birthCertificateFiles &&
        profile.birthCertificateFiles.length > 0
      ) {
        profile.birthCertificateFiles = await Promise.all(
          profile.birthCertificateFiles.map(async (image) =>
            this.storageService.getFileLink(
              FilesLocationsEnum.usersBirthCertificateFiles,
              image,
            ),
          ),
        );
      }

      if (profile.passportFiles && profile.passportFiles.length > 0) {
        profile.passportFiles = await Promise.all(
          profile.passportFiles.map(async (image) =>
            this.storageService.getFileLink(
              FilesLocationsEnum.usersPassportFiles,
              image,
            ),
          ),
        );
      }

      if (profile.civilNumberFiles && profile.civilNumberFiles.length > 0) {
        profile.civilNumberFiles = await Promise.all(
          profile.civilNumberFiles.map(async (image) =>
            this.storageService.getFileLink(
              FilesLocationsEnum.usersCivilNumberFiles,
              image,
            ),
          ),
        );
      }

      if (profile.loanContractFiles && profile.loanContractFiles.length > 0) {
        profile.loanContractFiles = await Promise.all(
          profile.loanContractFiles.map(async (image) =>
            this.storageService.getFileLink(
              FilesLocationsEnum.usersLoanContractFiles,
              image,
            ),
          ),
        );
      }
    }

    return profile;
  }
}
