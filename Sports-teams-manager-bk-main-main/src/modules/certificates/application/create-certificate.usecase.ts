import { Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IPushNotificationService,
  PUSH_NOTIFICATION_SERVICE,
} from 'src/modules/notification/push-notification/domain/push-notification.service.interface';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import {
  IUserRepository,
  USER_REPOSITORY,
} from 'src/modules/user/domain/user.repository.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import { Certificate } from '../domain/certificate.entity';
import {
  CERTIFICATE_REPOSITORY,
  ICertificateRepository,
} from '../domain/certificate.repository.interface';
import { CertificateFilesResolver } from '../infrastructure/certificate-files-resolver';

@Injectable()
export class CreateCertificateUseCase {
  constructor(
    @Inject(CERTIFICATE_REPOSITORY)
    private readonly certificateRepo: ICertificateRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    @Inject(USER_REPOSITORY)
    private readonly userRepo: IUserRepository,
    private readonly certificateFilesResolver: CertificateFilesResolver,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(
    dto: Certificate,
    currentUser: CurrentUser,
    files?: Express.Multer.File[],
  ) {
    try {
      const user = await this.userRepo.findById(dto.userId);

      if (files) {
        const documentsUUID = await Promise.all(
          files.map((file) =>
            this.storageService.upload(
              FilesLocationsEnum.usersCertificates,
              file,
            ),
          ),
        );
        dto.documents = documentsUUID;
      }

      let certificate = await this.certificateRepo.create(dto);

      certificate = await this.certificateFilesResolver.resolve(certificate);

      this.pushNotificationService.sendToDevice({
        title: 'تم إنشاء شهادة',
        body: `تم إنشاء شهادة جديدة للك لمعرفة التفاصيل اضغط هنا`,
        FCMToken: user.FCMToken,
        data: `/certificate?id=${certificate.id}`,
        readOrNot: false,
        eventDate: certificate.createdAt,
      });

      return certificate;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
