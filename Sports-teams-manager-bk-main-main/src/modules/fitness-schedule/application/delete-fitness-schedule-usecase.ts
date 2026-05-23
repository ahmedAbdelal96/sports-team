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
  FITNESS_SCHEDULE_REPOSITORY,
  IFitnessScheduleRepository,
} from '../domain/fitness-schedule.repository.interface';

@Injectable()
export class DeleteFitnessScheduleUseCase {
  constructor(
    @Inject(FITNESS_SCHEDULE_REPOSITORY)
    private readonly fitnessScheduleRepo: IFitnessScheduleRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(ids: string[], currentUser: CurrentUser) {
    try {
      const fitnessSchedules = await this.fitnessScheduleRepo.findByIds(ids);
      if (!fitnessSchedules) {
        throw new NotFoundException('Fitness Schedules not found');
      }

      for (const fitnessSchedule of fitnessSchedules) {
        await Promise.all(
          fitnessSchedule.documents.map((document) =>
            this.storageService.deleteItem(
              FilesLocationsEnum.usersFitnessSchedules,
              document,
            ),
          ),
        );
      }

      await this.fitnessScheduleRepo.deleteByIds(ids);

      fitnessSchedules.map((fitnessSchedule) => {
        this.pushNotificationService.sendToTopic({
          title: 'تم حذف فترة تدريب',
          body: `تم حذف فترة تدريب سابقة للك لمعرفة التفاصيل اضغط هنا`,
          topic: fitnessSchedule.teamId,
          data: `/fitness-schedule?id=${fitnessSchedule.id}`,
          readOrNot: false,
          eventDate: fitnessSchedule.createdAt,
        });
      });

      return { message: 'Fitness Schedules deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
