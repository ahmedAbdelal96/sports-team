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
  ITimeTableRepository,
  TIME_TABLE_REPOSITORY,
} from '../domain/time-table.repository.interface';

@Injectable()
export class DeleteTimeTableUseCase {
  constructor(
    @Inject(TIME_TABLE_REPOSITORY)
    private readonly timeTableRepo: ITimeTableRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(ids: string[], currentUser: CurrentUser) {
    try {
      const timeTables = await this.timeTableRepo.findByIds(ids);
      if (!timeTables) {
        throw new NotFoundException('TimeTables not found');
      }

      for (const timeTable of timeTables) {
        await Promise.all(
          timeTable.documents.map((document) =>
            this.storageService.deleteItem(
              FilesLocationsEnum.timeTableFiles,
              document,
            ),
          ),
        );
      }

      await this.timeTableRepo.deleteByIds(ids);

      timeTables.map((timeTable) => {
        this.pushNotificationService.sendToTopic({
          title: 'تم حذف الجدول الزمني',
          body: `تم حذف الجدول الزمني سابقة للك لمعرفة التفاصيل اضغط هنا`,
          topic: timeTable.team.id,
          data: `/time-table?id=${timeTable.id}`,
          readOrNot: false,
          eventDate: timeTable.createdAt,
        });
      });

      return { message: 'TimeTables deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
