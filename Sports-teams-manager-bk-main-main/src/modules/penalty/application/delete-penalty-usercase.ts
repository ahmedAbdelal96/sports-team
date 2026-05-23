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
  IPenaltyRepository,
  PENALTY_REPOSITORY,
} from '../domain/penalty.repository.interface';

@Injectable()
export class DeletePenaltyUseCase {
  constructor(
    @Inject(PENALTY_REPOSITORY)
    private readonly penaltyRepo: IPenaltyRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(ids: string[], currentUser: CurrentUser) {
    try {
      const penalties = await this.penaltyRepo.findByIds(ids);
      if (!penalties) {
        throw new NotFoundException('Penalties not found');
      }

      for (const penalty of penalties) {
        await Promise.all(
          penalty.documents.map((document) =>
            this.storageService.deleteItem(
              FilesLocationsEnum.usersPenalties,
              document,
            ),
          ),
        );
      }

      await this.penaltyRepo.deleteByIds(ids);

      penalties.map((penalty) => {
        this.pushNotificationService.sendToDevice({
          title: 'تم حذف عقوبة',
          body: `تم حذف عقوبة سابقة للك لمعرفة التفاصيل اضغط هنا`,
          FCMToken: penalty.user.FCMToken,
          data: `/penalty?id=${penalty.id}`,
        });
      });

      return { message: 'Penalties deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
