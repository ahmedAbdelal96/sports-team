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
  ILeagueRepository,
  LEAGUE_REPOSITORY,
} from '../domain/league.repository.interface';

@Injectable()
export class DeleteLeagueUseCase {
  constructor(
    @Inject(LEAGUE_REPOSITORY)
    private readonly leagueRepo: ILeagueRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(ids: string[], currentUser: CurrentUser) {
    try {
      const leagues = await this.leagueRepo.findByIds(ids);
      if (!leagues) {
        throw new NotFoundException('Leagues not found');
      }

      await this.leagueRepo.deleteByIds(ids);

      leagues.map((league) => {
        this.pushNotificationService.sendToTopic({
          title: 'تم حذف ليغ',
          body: `تم حذف ليغ سابق للك لمعرفة التفاصيل اضغط هنا`,
          topic: league.team.id,
          data: `/league?id=${league.id}`,
        });
      });
      return { message: 'Leagues deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
