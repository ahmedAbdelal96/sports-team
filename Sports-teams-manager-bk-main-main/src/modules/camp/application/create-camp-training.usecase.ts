import { BadRequestException, Inject, Injectable } from '@nestjs/common';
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
import { CampTrainings } from '../domain/camp.entity';
import {
  CAMP_REPOSITORY,
  ICampRepository,
} from '../domain/camp.repository.interface';

@Injectable()
export class CreateCampTrainingUseCase {
  constructor(
    @Inject(CAMP_REPOSITORY)
    private readonly campRepo: ICampRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    @Inject(SEASON_REPOSITORY)
    private readonly seasonRepo: ISeasonRepository,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(dto: CampTrainings, currentUser: CurrentUser) {
    try {
      const season = await this.seasonRepo.findCurrentSeason();

      if (!season) {
        throw new BadRequestException('No Current Season is set');
      }

      let campTraining = await this.campRepo.createCampTrainings(dto);

      this.pushNotificationService.sendToTopic({
        title: 'تم إنشاء حضور جديد للتدريب',
        body: `تم إنشاء تدريب جديد للمعسكر ${campTraining.camp.name} لمعرفة التفاصيل اضغط هنا`,
        topic: campTraining.camp.teamId,
        data: `/camp-training?id=${campTraining.id}`,
        readOrNot: false,
        eventDate: campTraining.createdAt,
      });

      return campTraining;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
