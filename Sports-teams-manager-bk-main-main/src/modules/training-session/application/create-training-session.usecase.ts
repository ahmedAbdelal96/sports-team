import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import {
  IPushNotificationService,
  PUSH_NOTIFICATION_SERVICE,
} from 'src/modules/notification/push-notification/domain/push-notification.service.interface';
import {
  ISeasonRepository,
  SEASON_REPOSITORY,
} from 'src/modules/season/domain/season.repository.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import { TrainingSession } from '../domain/training-session.entity';
import {
  ITrainingSessionRepository,
  TRAINING_SESSION_REPOSITORY,
} from '../domain/training-session.repository.interface';
import { TrainingSessionFilesResolver } from '../infrastructure/training-session-files-resolver';

@Injectable()
export class CreateTrainingSessionUseCase {
  constructor(
    @Inject(TRAINING_SESSION_REPOSITORY)
    private readonly trainingSessionRepo: ITrainingSessionRepository,
    @Inject(SEASON_REPOSITORY)
    private readonly seasonRepo: ISeasonRepository,
    private readonly trainingSessionFilesResolver: TrainingSessionFilesResolver,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(dto: TrainingSession, currentUser: CurrentUser) {
    try {
      const season = await this.seasonRepo.findCurrentSeason();

      if (!season) {
        throw new BadRequestException('No Current Season is set');
      }

      dto.seasonId = season.id;

      let trainingSession = await this.trainingSessionRepo.create(dto);

      trainingSession =
        await this.trainingSessionFilesResolver.resolve(trainingSession);

      this.pushNotificationService.sendToTopic({
        title: 'تم إنشاء الجلسة التدريبية',
        body: `تم إنشاء الجلسة التدريبية جديدة للك لمعرفة التفاصيل اضغط هنا`,
        topic: trainingSession.team.id,
        data: `/training-session?id=${trainingSession.id}`,
        readOrNot: false,
        eventDate: trainingSession.createdAt,
      });

      return trainingSession;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
