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
  IMatchRepository,
  MATCH_REPOSITORY,
} from '../domain/match.repository.interface';

@Injectable()
export class DeleteMatchUseCase {
  constructor(
    @Inject(MATCH_REPOSITORY)
    private readonly matchRepo: IMatchRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(ids: string[], currentUser: CurrentUser) {
    try {
      const matches = await this.matchRepo.findByIds(ids);
      if (!matches) {
        throw new NotFoundException('Matches not found');
      }

      await this.matchRepo.deleteByIds(ids);

      matches.map((match) => {
        this.pushNotificationService.sendToTopic({
          title: 'تم حذف مباراة',
          body: `تم حذف مباراة سابقة للك لمعرفة التفاصيل اضغط هنا`,
          topic: match.team.id,
          data: `/match?id=${match.id}`,
        });
      });

      return { message: 'Matches deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
