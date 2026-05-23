import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IPushNotificationService,
  PUSH_NOTIFICATION_SERVICE,
} from 'src/modules/notification/push-notification/domain/push-notification.service.interface';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import { Certificate } from '../domain/certificate.entity';
import {
  CERTIFICATE_REPOSITORY,
  ICertificateRepository,
} from '../domain/certificate.repository.interface';
import { CertificateFilesResolver } from '../infrastructure/certificate-files-resolver';

@Injectable()
export class UpdateCertificateUseCase {
  constructor(
    @Inject(CERTIFICATE_REPOSITORY)
    private readonly certificateRepo: ICertificateRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly certificateFilesResolver: CertificateFilesResolver,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(
    id: string,
    input: Certificate,
    currentUser: CurrentUser,
    files?: Express.Multer.File[],
  ) {
    try {
      const { id: _, ...rest } = input;

      const certificate = await this.certificateRepo.findById(id);

      if (!certificate) {
        throw new ConflictException({
          message: 'Certificate not found',
          fieldErrors: { id: 'Certificate not found' },
        });
      }

      if (files) {
        const documentsUUID = await Promise.all(
          files.map((file) =>
            this.storageService.upload(
              FilesLocationsEnum.usersCertificates,
              file,
            ),
          ),
        );
        rest.documents = [...certificate.documents, ...documentsUUID];
      }

      const updatedCertificate = await this.certificateRepo.update(id, rest);

      this.pushNotificationService.sendToDevice({
        title: 'تم تعديل شهادة',
        body: `تم تعديل شهادة سابقة لك لمعرفة التفاصيل اضغط هنا`,
        FCMToken: certificate.User.FCMToken,
        data: `/certificate?id=${certificate.id}`,
        readOrNot: false,
        eventDate: certificate.createdAt,
      });

      return await this.certificateFilesResolver.resolve(updatedCertificate);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
