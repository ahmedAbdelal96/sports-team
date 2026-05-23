import { Inject, Injectable, NotFoundException } from '@nestjs/common';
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
export class DeleteCampTrainingUseCase {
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
      const campTrainings = await this.campRepo.findCampTrainingsByIds(ids);
      if (!campTrainings) {
        throw new NotFoundException('Camp Trainings not found');
      }

      await this.campRepo.deleteCampTrainings(ids);

      campTrainings.map((campTraining) => {
        this.pushNotificationService.sendToTopic({
          title: 'تم حذف تدريب',
          body: `تم حذف تدريب سابق لك لمعرفة التفاصيل اضغط هنا`,
          topic: campTraining.camp.teamId,
          data: `/camp-training?id=${campTraining.id}`,
          readOrNot: false,
          eventDate: campTraining.createdAt,
        });
      });

      return { message: 'Camp Trainings deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
