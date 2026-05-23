import { ConflictException, Inject, Injectable } from '@nestjs/common';
import {
  IPushNotificationService,
  PUSH_NOTIFICATION_SERVICE,
} from 'src/modules/notification/push-notification/domain/push-notification.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import { CampTrainings } from '../domain/camp.entity';
import {
  CAMP_REPOSITORY,
  ICampRepository,
} from '../domain/camp.repository.interface';

@Injectable()
export class UpdateCampTrainingUseCase {
  constructor(
    @Inject(CAMP_REPOSITORY)
    private readonly campRepo: ICampRepository,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(id: string, input: CampTrainings, currentUser: CurrentUser) {
    try {
      const { id: _, ...rest } = input;

      const camp = await this.campRepo.findCampTrainingById(id);

      if (!camp) {
        throw new ConflictException({
          message: 'Camp training not found',
          fieldErrors: { id: 'Camp training not found' },
        });
      }

      const updatedCamp = await this.campRepo.updateCampTrainings(id, rest);

      this.pushNotificationService.sendToTopic({
        title: 'تم تعديل تدريب',
        body: `تم تعديل تدريب سابق لك لمعرفة التفاصيل اضغط هنا`,
        topic: camp.camp.teamId,
        data: `/camp-training?id=${camp.id}`,
        readOrNot: false,
        eventDate: camp.createdAt,
      });

      return updatedCamp;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
