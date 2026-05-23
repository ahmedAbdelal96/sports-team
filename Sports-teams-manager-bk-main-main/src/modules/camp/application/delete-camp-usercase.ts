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
  CAMP_REPOSITORY,
  ICampRepository,
} from '../domain/camp.repository.interface';

@Injectable()
export class DeleteCampUseCase {
  constructor(
    @Inject(CAMP_REPOSITORY)
    private readonly campRepo: ICampRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(ids: string[], currentUser: CurrentUser) {
    try {
      const camps = await this.campRepo.findByIds(ids);
      if (!camps) {
        throw new NotFoundException('TimeTables not found');
      }

      for (const camp of camps) {
        await Promise.all(
          camp.documents.map((document) =>
            this.storageService.deleteItem(
              FilesLocationsEnum.campFiles,
              document,
            ),
          ),
        );
      }

      camps.map((camp) => {
        this.pushNotificationService.sendToTopic({
          title: 'تم حذف معسكر',
          body: `تم حذف معسكر سابق لك لمعرفة التفاصيل اضغط هنا`,
          topic: camp.teamId,
          data: `/camp?id=${camp.id}`,
          readOrNot: false,
          eventDate: camp.createdAt,
        });
      });

      await this.campRepo.deleteByIds(ids);
      return { message: 'Camps deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
