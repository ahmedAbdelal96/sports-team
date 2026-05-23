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
  ITrainingSessionRepository,
  TRAINING_SESSION_REPOSITORY,
} from '../domain/training-session.repository.interface';

@Injectable()
export class DeleteTrainingSessionUseCase {
  constructor(
    @Inject(TRAINING_SESSION_REPOSITORY)
    private readonly trainingSessionRepo: ITrainingSessionRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(ids: string[], currentUser: CurrentUser) {
    try {
      const trainingSessions = await this.trainingSessionRepo.findByIds(ids);
      if (!trainingSessions) {
        throw new NotFoundException('TrainingSessions not found');
      }

      await this.trainingSessionRepo.deleteByIds(ids);

      trainingSessions.map((trainingSession) => {
        this.pushNotificationService.sendToTopic({
          title: 'تم حذف الجلسة التدريبية',
          body: `تم حذف الجلسة التدريبية سابقة للك لمعرفة التفاصيل اضغط هنا`,
          topic: trainingSession.team.id,
          data: `/training-session?id=${trainingSession.id}`,
          readOrNot: false,
          eventDate: trainingSession.createdAt,
        });
      });
      return { message: 'TrainingSessions deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
