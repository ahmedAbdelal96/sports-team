import { Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { Certificate } from '../domain/certificate.entity';

@Injectable()
export class CertificateFilesResolver {
  constructor(
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
  ) {}

  async resolve(certificate: Certificate): Promise<Certificate> {
    if (certificate.documents) {
      certificate.documents = await Promise.all(
        certificate.documents.map(async (document) => {
          return await this.storageService.getFileLink(
            FilesLocationsEnum.usersCertificates,
            document,
          );
        }),
      );
    }

    if (certificate.User) {
      if (certificate.User.avatar) {
        certificate.User.avatar = await this.storageService.getFileLink(
          FilesLocationsEnum.usersAvatars,
          certificate.User.avatar,
        );
      }
    }

    return certificate;
  }
}
