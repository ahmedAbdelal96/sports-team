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
import { TimeTable } from '../domain/time-table.entity';
import {
  ITimeTableRepository,
  TIME_TABLE_REPOSITORY,
} from '../domain/time-table.repository.interface';
import { TimeTableFilesResolver } from '../infrastructure/time-table-files-resolver';

@Injectable()
export class UpdateTimeTableUseCase {
  constructor(
    @Inject(TIME_TABLE_REPOSITORY)
    private readonly timeTableRepo: ITimeTableRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly timeTableFilesResolver: TimeTableFilesResolver,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(
    id: string,
    input: TimeTable,
    currentUser: CurrentUser,
    files?: Express.Multer.File[],
  ) {
    try {
      const { id: _, ...rest } = input;

      const timeTable = await this.timeTableRepo.findById(id);

      if (!timeTable) {
        throw new ConflictException({
          message: 'TimeTable not found',
          fieldErrors: { id: 'TimeTable not found' },
        });
      }

      if (files) {
        const documentsUUID = await Promise.all(
          files.map((file) =>
            this.storageService.upload(FilesLocationsEnum.timeTableFiles, file),
          ),
        );
        rest.documents = [...timeTable.documents, ...documentsUUID];
      }

      const updatedTimeTable = await this.timeTableRepo.update(id, rest);

      this.pushNotificationService.sendToTopic({
        title: 'تم تعديل الجدول الزمني',
        body: `تم تعديل الجدول الزمني سابقة للك لمعرفة التفاصيل اضغط هنا`,
        topic: updatedTimeTable.team.id,
        data: `/time-table?id=${updatedTimeTable.id}`,
        readOrNot: false,
        eventDate: updatedTimeTable.createdAt,
      });

      return await this.timeTableFilesResolver.resolve(updatedTimeTable);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
