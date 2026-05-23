import { Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { User } from '../domain/user.entity';

@Injectable()
export class UserFilesResolver {
  constructor(
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
  ) {}

  async resolve(user: User): Promise<User> {
    if (user.avatar) {
      user.avatar = await this.storageService.getFileLink(
        FilesLocationsEnum.usersAvatars,
        user.avatar,
      );
    }

    if (user.teams) {
      user.teams.forEach(async (team) => {
        if (team.logo) {
          team.logo = await this.storageService.getFileLink(
            FilesLocationsEnum.teamsLogos,
            team.logo,
          );
        }
        if (team.club) {
          team.club.logo = await this.storageService.getFileLink(
            FilesLocationsEnum.clubsLogos,
            team.club.logo,
          );
        }
      });
    }

    if (user.profile) {
      if (user.profile.passportFiles) {
        user.profile.passportFiles = await Promise.all(
          user.profile.passportFiles.map(async (file) => {
            return await this.storageService.getFileLink(
              FilesLocationsEnum.usersPassportFiles,
              file,
            );
          }),
        );
      }

      if (user.profile.civilNumberFiles) {
        user.profile.civilNumberFiles = await Promise.all(
          user.profile.civilNumberFiles.map(async (file) => {
            return await this.storageService.getFileLink(
              FilesLocationsEnum.usersCivilNumberFiles,
              file,
            );
          }),
        );
      }

      if (user.profile.birthCertificateFiles) {
        user.profile.birthCertificateFiles = await Promise.all(
          user.profile.birthCertificateFiles.map(async (file) => {
            return await this.storageService.getFileLink(
              FilesLocationsEnum.usersBirthCertificateFiles,
              file,
            );
          }),
        );
      }

      if (user.profile.loanContractFiles) {
        user.profile.loanContractFiles = await Promise.all(
          user.profile.loanContractFiles.map(async (file) => {
            return await this.storageService.getFileLink(
              FilesLocationsEnum.usersLoanContractFiles,
              file,
            );
          }),
        );
      }
    }
    return user;
  }
}
