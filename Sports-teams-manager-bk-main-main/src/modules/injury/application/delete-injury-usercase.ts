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
  IInjuryRepository,
  INJURY_REPOSITORY,
} from '../domain/injury.repository.interface';

@Injectable()
export class DeleteInjuryUseCase {
  constructor(
    @Inject(INJURY_REPOSITORY)
    private readonly injuryRepo: IInjuryRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(ids: string[], currentUser: CurrentUser) {
    try {
      const injuries = await this.injuryRepo.findByIds(ids);
      if (!injuries) {
        throw new NotFoundException('Injuries not found');
      }

      for (const injury of injuries) {
        await Promise.all(
          injury.documents.map((document) =>
            this.storageService.deleteItem(
              FilesLocationsEnum.usersInjuries,
              document,
            ),
          ),
        );
      }

      await this.injuryRepo.deleteByIds(ids);

      injuries.map((injury) => {
        this.pushNotificationService.sendToDevice({
          title: 'تم حذف إصابة',
          body: `تم حذف إصابة سابقة للك لمعرفة التفاصيل اضغط هنا`,
          FCMToken: injury.user.FCMToken,
          data: `/injury?id=${injury.id}`,
          readOrNot: false,
          eventDate: injury.createdAt,
        });
      });

      return { message: 'Injuries deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
