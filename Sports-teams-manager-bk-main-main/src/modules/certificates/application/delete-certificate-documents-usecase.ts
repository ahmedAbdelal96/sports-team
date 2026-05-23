import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  CERTIFICATE_REPOSITORY,
  ICertificateRepository,
} from '../domain/certificate.repository.interface';

@Injectable()
export class DeleteCertificateDocumentsUseCase {
  constructor(
    @Inject(CERTIFICATE_REPOSITORY)
    private readonly certificateRepo: ICertificateRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string, currentUser: CurrentUser, fileLink: string) {
    try {
      const certificate = await this.certificateRepo.findById(id);
      if (!certificate) {
        throw new NotFoundException('Certificate not found');
      }

      const fileUUID = await this.storageService.getFileUUID(fileLink);

      await this.storageService.deleteItem(
        FilesLocationsEnum.usersCertificates,
        fileUUID,
      );

      const certificateDocuments = certificate.documents.filter(
        (document) => document !== fileUUID,
      );

      await this.certificateRepo.deleteCertificateDocuments(
        id,
        certificateDocuments,
      );
      return { message: 'Certificate document deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
