import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IPushNotificationService,
  PUSH_NOTIFICATION_SERVICE,
} from 'src/modules/notification/push-notification/domain/push-notification.service.interface';
import {
  ISeasonRepository,
  SEASON_REPOSITORY,
} from 'src/modules/season/domain/season.repository.interface';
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
export class CreateTimeTableUseCase {
  constructor(
    @Inject(TIME_TABLE_REPOSITORY)
    private readonly timeTableRepo: ITimeTableRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    @Inject(SEASON_REPOSITORY)
    private readonly seasonRepo: ISeasonRepository,
    private readonly timeTableFilesResolver: TimeTableFilesResolver,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(
    dto: TimeTable,
    currentUser: CurrentUser,
    files?: Express.Multer.File[],
  ) {
    try {
      const season = await this.seasonRepo.findCurrentSeason();

      if (!season) {
        throw new BadRequestException('No Current Season is set');
      }

      if (files) {
        const documentsUUID = await Promise.all(
          files.map((file) =>
            this.storageService.upload(FilesLocationsEnum.timeTableFiles, file),
          ),
        );
        dto.documents = documentsUUID;
      }
      dto.seasonId = season.id;

      let timeTable = await this.timeTableRepo.create(dto);

      timeTable = await this.timeTableFilesResolver.resolve(timeTable);

      this.pushNotificationService.sendToTopic({
        title: 'تم إنشاء الجدول الزمني',
        body: `تم إنشاء الجدول الزمني جديد للك لمعرفة التفاصيل اضغط هنا`,
        topic: timeTable.team.id,
        data: `/time-table?id=${timeTable.id}`,
        readOrNot: false,
        eventDate: timeTable.createdAt,
      });

      return timeTable;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
