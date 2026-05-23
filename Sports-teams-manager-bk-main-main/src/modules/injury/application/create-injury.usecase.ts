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
import {
  IUserRepository,
  USER_REPOSITORY,
} from 'src/modules/user/domain/user.repository.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import { Injury } from '../domain/injury.entity';
import {
  IInjuryRepository,
  INJURY_REPOSITORY,
} from '../domain/injury.repository.interface';
import { InjuryFilesResolver } from '../infrastructure/injury-files-resolver';

@Injectable()
export class CreateInjuryUseCase {
  constructor(
    @Inject(INJURY_REPOSITORY)
    private readonly injuryRepo: IInjuryRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    @Inject(USER_REPOSITORY)
    private readonly userRepo: IUserRepository,
    @Inject(SEASON_REPOSITORY)
    private readonly seasonRepo: ISeasonRepository,
    private readonly injuryFilesResolver: InjuryFilesResolver,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(
    dto: Injury,
    currentUser: CurrentUser,
    files?: Express.Multer.File[],
  ) {
    try {
      const user = await this.userRepo.findById(dto.userId);

      const season = await this.seasonRepo.findCurrentSeason();

      if (!season) {
        throw new BadRequestException('No Current Season is set');
      }

      if (files) {
        const documentsUUID = await Promise.all(
          files.map((file) =>
            this.storageService.upload(FilesLocationsEnum.usersInjuries, file),
          ),
        );
        dto.documents = documentsUUID;
      }

      dto.seasonId = season.id;

      let injury = await this.injuryRepo.create(dto);

      injury = await this.injuryFilesResolver.resolve(injury);

      this.pushNotificationService.sendToDevice({
        title: 'تم إنشاء إصابة',
        body: `تم إنشاء إصابة جديدة للك لمعرفة التفاصيل اضغط هنا`,
        FCMToken: user.FCMToken,
        data: `/injury?id=${injury.id}`,
        readOrNot: false,
        eventDate: injury.createdAt,
      });

      return injury;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
