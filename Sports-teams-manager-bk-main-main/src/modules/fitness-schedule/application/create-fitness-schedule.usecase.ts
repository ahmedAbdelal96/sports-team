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
import {
  IUserRepository,
  USER_REPOSITORY,
} from 'src/modules/user/domain/user.repository.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import { FitnessSchedule } from '../domain/fitness-schedule.entity';
import {
  FITNESS_SCHEDULE_REPOSITORY,
  IFitnessScheduleRepository,
} from '../domain/fitness-schedule.repository.interface';
import { FitnessScheduleFilesResolver } from '../infrastructure/fitness-schedule-files-resolver';

@Injectable()
export class CreateFitnessScheduleUseCase {
  constructor(
    @Inject(FITNESS_SCHEDULE_REPOSITORY)
    private readonly fitnessScheduleRepo: IFitnessScheduleRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    @Inject(USER_REPOSITORY)
    private readonly userRepo: IUserRepository,
    @Inject(SEASON_REPOSITORY)
    private readonly seasonRepo: ISeasonRepository,
    private readonly fitnessScheduleFilesResolver: FitnessScheduleFilesResolver,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(
    dto: FitnessSchedule,
    currentUser: CurrentUser,
    files?: Express.Multer.File[],
  ) {
    try {
      const user = await this.userRepo.findById(dto.userId);

      const season = await this.seasonRepo.findCurrentSeason();

      if (!season) {
        throw new BadRequestException('No Current Season is set');
      }

      if (files) {
        const documentsUUID = await Promise.all(
          files.map((file) =>
            this.storageService.upload(
              FilesLocationsEnum.usersFitnessSchedules,
              file,
            ),
          ),
        );
        dto.documents = documentsUUID;
      }

      dto.seasonId = season.id;

      let fitnessSchedule = await this.fitnessScheduleRepo.create(dto);

      fitnessSchedule =
        await this.fitnessScheduleFilesResolver.resolve(fitnessSchedule);

      this.pushNotificationService.sendToDevice({
        title: 'تم إنشاء فترة تدريب',
        body: `تم إنشاء فترة تدريب جديدة لك لمعرفة التفاصيل اضغط هنا`,
        FCMToken: user.FCMToken,
        data: `/fitness-schedule?id=${fitnessSchedule.id}`,
        readOrNot: false,
        eventDate: fitnessSchedule.createdAt,
      });

      return fitnessSchedule;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
