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
import { League } from '../domain/league.entity';
import {
  ILeagueRepository,
  LEAGUE_REPOSITORY,
} from '../domain/league.repository.interface';
import { LeagueFilesResolver } from '../infrastructure/league-files-resolver';

@Injectable()
export class CreateLeagueUseCase {
  constructor(
    @Inject(LEAGUE_REPOSITORY)
    private readonly leagueRepo: ILeagueRepository,
    @Inject(SEASON_REPOSITORY)
    private readonly seasonRepo: ISeasonRepository,
    private readonly leagueFilesResolver: LeagueFilesResolver,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(dto: League, currentUser: CurrentUser) {
    try {
      const season = await this.seasonRepo.findCurrentSeason();

      if (!season) {
        throw new BadRequestException('No Current Season is set');
      }

      dto.seasonId = season.id;

      let league = await this.leagueRepo.create(dto);

      league = await this.leagueFilesResolver.resolve(league);

      this.pushNotificationService.sendToTopic({
        title: 'تم إنشاء ليغ',
        body: `تم إنشاء ليغ جديد للك لمعرفة التفاصيل اضغط هنا`,
        topic: league.team.id,
        data: `/league?id=${league.id}`,
        readOrNot: false,
        eventDate: league.createdAt,
      });

      return league;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
