import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  IProfileRepository,
  PROFILE_REPOSITORY,
} from '../domain/profile.repository.interface';

@Injectable()
export class DeleteProfileAttachmentUseCase {
  constructor(
    @Inject(PROFILE_REPOSITORY)
    private readonly profileRepo: IProfileRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string, attachmentLink: string, currentUser: CurrentUser) {
    try {
      const profile = await this.profileRepo.findById(id);

      if (!profile) {
        throw new ConflictException({
          message: 'Profile not found',
          fieldErrors: { id: 'Profile not found' },
        });
      }

      console.log(attachmentLink);

      const fileUUID = await this.storageService.getFileUUID(attachmentLink);

      await this.storageService.deleteItem(
        FilesLocationsEnum.usersPassportFiles,
        fileUUID,
      );

      await this.storageService.deleteItem(
        FilesLocationsEnum.usersCivilNumberFiles,
        fileUUID,
      );

      await this.storageService.deleteItem(
        FilesLocationsEnum.usersBirthCertificateFiles,
        fileUUID,
      );

      await this.storageService.deleteItem(
        FilesLocationsEnum.usersLoanContractFiles,
        fileUUID,
      );

      const newPassportFiles = profile.passportFiles.filter(
        (file) => file !== fileUUID,
      );

      const newCivilNumberFiles = profile.civilNumberFiles.filter(
        (file) => file !== fileUUID,
      );

      const newBirthCertificateFiles = profile.birthCertificateFiles.filter(
        (file) => file !== fileUUID,
      );

      const newLoanContractFiles = profile.loanContractFiles.filter(
        (file) => file !== fileUUID,
      );

      await this.profileRepo.deleteAttachment(id, {
        ...profile,
        passportFiles: newPassportFiles,
        civilNumberFiles: newCivilNumberFiles,
        birthCertificateFiles: newBirthCertificateFiles,
        loanContractFiles: newLoanContractFiles,
      });

      return {
        message: 'Attachment deleted successfully',
      };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
