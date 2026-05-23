import { ConflictException, Inject, Injectable } from '@nestjs/common';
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
import { TrainingSession } from '../domain/training-session.entity';
import {
  ITrainingSessionRepository,
  TRAINING_SESSION_REPOSITORY,
} from '../domain/training-session.repository.interface';
import { TrainingSessionFilesResolver } from '../infrastructure/training-session-files-resolver';

@Injectable()
export class UpdateTrainingSessionUseCase {
  constructor(
    @Inject(TRAINING_SESSION_REPOSITORY)
    private readonly trainingSessionRepo: ITrainingSessionRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly trainingSessionFilesResolver: TrainingSessionFilesResolver,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(id: string, input: TrainingSession, currentUser: CurrentUser) {
    try {
      const { id: _, ...rest } = input;

      const trainingSession = await this.trainingSessionRepo.findById(id);

      if (!trainingSession) {
        throw new ConflictException({
          message: 'TrainingSession not found',
          fieldErrors: { id: 'TrainingSession not found' },
        });
      }

      const updatedTrainingSession = await this.trainingSessionRepo.update(
        id,
        rest,
      );

      this.pushNotificationService.sendToTopic({
        title: 'تم تعديل الجلسة التدريبية',
        body: `تم تعديل الجلسة التدريبية سابقة للك لمعرفة التفاصيل اضغط هنا`,
        topic: updatedTrainingSession.team.id,
        data: `/training-session?id=${updatedTrainingSession.id}`,
        readOrNot: false,
        eventDate: updatedTrainingSession.createdAt,
      });

      return await this.trainingSessionFilesResolver.resolve(
        updatedTrainingSession,
      );
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
