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
import { League } from '../domain/league.entity';
import {
  ILeagueRepository,
  LEAGUE_REPOSITORY,
} from '../domain/league.repository.interface';
import { LeagueFilesResolver } from '../infrastructure/league-files-resolver';

@Injectable()
export class UpdateLeagueUseCase {
  constructor(
    @Inject(LEAGUE_REPOSITORY)
    private readonly leagueRepo: ILeagueRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly leagueFilesResolver: LeagueFilesResolver,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(id: string, input: League, currentUser: CurrentUser) {
    try {
      const { id: _, ...rest } = input;

      const league = await this.leagueRepo.findById(id);

      if (!league) {
        throw new ConflictException({
          message: 'League not found',
          fieldErrors: { id: 'League not found' },
        });
      }

      const updatedLeague = await this.leagueRepo.update(id, rest);

      this.pushNotificationService.sendToTopic({
        title: 'تم تعديل ليغ',
        body: `تم تعديل ليغ سابق للك لمعرفة التفاصيل اضغط هنا`,
        topic: updatedLeague.team.id,
        data: `/league?id=${updatedLeague.id}`,
        readOrNot: false,
        eventDate: updatedLeague.createdAt,
      });

      return await this.leagueFilesResolver.resolve(updatedLeague);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
