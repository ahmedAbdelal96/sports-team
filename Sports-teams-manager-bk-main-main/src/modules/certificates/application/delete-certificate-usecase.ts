import { Inject, Injectable, NotFoundException } from '@nestjs/common';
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
import {
  CERTIFICATE_REPOSITORY,
  ICertificateRepository,
} from '../domain/certificate.repository.interface';

@Injectable()
export class DeleteCertificateUseCase {
  constructor(
    @Inject(CERTIFICATE_REPOSITORY)
    private readonly certificateRepo: ICertificateRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(ids: string[], currentUser: CurrentUser) {
    try {
      const certificates = await this.certificateRepo.findByIds(ids);
      if (!certificates) {
        throw new NotFoundException('Certificates not found');
      }

      for (const certificate of certificates) {
        await Promise.all(
          certificate.documents.map((document) =>
            this.storageService.deleteItem(
              FilesLocationsEnum.usersCertificates,
              document,
            ),
          ),
        );
      }

      await this.certificateRepo.deleteByIds(ids);

      certificates.map((certificate) => {
        this.pushNotificationService.sendToDevice({
          title: 'تم حذف شهادة',
          body: `تم حذف شهادة سابقة للك لمعرفة التفاصيل اضغط هنا`,
          FCMToken: certificate.User.FCMToken,
          data: `/certificate?id=${certificate.id}`,
          readOrNot: false,
          eventDate: certificate.createdAt,
        });
      });

      return { message: 'Certificates deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
