import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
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
import { Match } from '../domain/match.entity';
import {
  IMatchRepository,
  MATCH_REPOSITORY,
} from '../domain/match.repository.interface';
import { MatchFilesResolver } from '../infrastructure/match-files-resolver';

@Injectable()
export class CreateMatchUseCase {
  constructor(
    @Inject(MATCH_REPOSITORY)
    private readonly matchRepo: IMatchRepository,
    @Inject(SEASON_REPOSITORY)
    private readonly seasonRepo: ISeasonRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly matchFilesResolver: MatchFilesResolver,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(
    dto: Match,
    currentUser: CurrentUser,
    files: Express.Multer.File[],
  ) {
    try {
      const season = await this.seasonRepo.findCurrentSeason();

      if (!season) {
        throw new BadRequestException('No Current Season is set');
      }

      if (files) {
        const documentsUUID = await Promise.all(
          files.map((file) =>
            this.storageService.upload(FilesLocationsEnum.matchesFiles, file),
          ),
        );
        dto.documents = documentsUUID;
      }

      dto.seasonId = season.id;

      let match = await this.matchRepo.create(dto);

      match = await this.matchFilesResolver.resolve(match);

      this.pushNotificationService.sendToTopic({
        title: 'تم إنشاء مباراة',
        body: `تم إنشاء مباراة جديدة للك لمعرفة التفاصيل اضغط هنا`,
        topic: match.team.id,
        data: `/match?id=${match.id}`,
        readOrNot: false,
        eventDate: match.createdAt,
      });

      return match;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
