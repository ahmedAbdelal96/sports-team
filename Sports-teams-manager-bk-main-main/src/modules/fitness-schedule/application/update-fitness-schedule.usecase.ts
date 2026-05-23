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
import { FitnessSchedule } from '../domain/fitness-schedule.entity';
import {
  FITNESS_SCHEDULE_REPOSITORY,
  IFitnessScheduleRepository,
} from '../domain/fitness-schedule.repository.interface';
import { FitnessScheduleFilesResolver } from '../infrastructure/fitness-schedule-files-resolver';

@Injectable()
export class UpdateFitnessScheduleUseCase {
  constructor(
    @Inject(FITNESS_SCHEDULE_REPOSITORY)
    private readonly fitnessScheduleRepo: IFitnessScheduleRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly fitnessScheduleFilesResolver: FitnessScheduleFilesResolver,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(
    id: string,
    input: FitnessSchedule,
    currentUser: CurrentUser,
    files?: Express.Multer.File[],
  ) {
    try {
      const { id: _, ...rest } = input;

      const fitnessSchedule = await this.fitnessScheduleRepo.findById(id);

      if (!fitnessSchedule) {
        throw new ConflictException({
          message: 'Fitness Schedule not found',
          fieldErrors: { id: 'Fitness Schedule not found' },
        });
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
        rest.documents = [...fitnessSchedule.documents, ...documentsUUID];
      }

      const updatedFitnessSchedule = await this.fitnessScheduleRepo.update(
        id,
        rest,
      );

      this.pushNotificationService.sendToDevice({
        title: 'تم تعديل فترة تدريب',
        body: `تم تعديل فترة تدريب سابقة للك لمعرفة التفاصيل اضغط هنا`,
        FCMToken: fitnessSchedule.user.FCMToken,
        data: `/fitness-schedule?id=${fitnessSchedule.id}`,
        readOrNot: false,
        eventDate: fitnessSchedule.createdAt,
      });

      return await this.fitnessScheduleFilesResolver.resolve(
        updatedFitnessSchedule,
      );
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
