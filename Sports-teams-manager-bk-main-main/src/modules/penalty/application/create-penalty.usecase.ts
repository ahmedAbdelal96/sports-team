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
import { Penalty } from '../domain/penalty.entity';
import {
  IPenaltyRepository,
  PENALTY_REPOSITORY,
} from '../domain/penalty.repository.interface';
import { PenaltyFilesResolver } from '../infrastructure/penalty-files-resolver';

@Injectable()
export class CreatePenaltyUseCase {
  constructor(
    @Inject(PENALTY_REPOSITORY)
    private readonly penaltyRepo: IPenaltyRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    @Inject(USER_REPOSITORY)
    private readonly userRepo: IUserRepository,
    @Inject(SEASON_REPOSITORY)
    private readonly seasonRepo: ISeasonRepository,
    private readonly penaltyFilesResolver: PenaltyFilesResolver,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(
    dto: Penalty,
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
            this.storageService.upload(FilesLocationsEnum.usersPenalties, file),
          ),
        );
        dto.documents = documentsUUID;
      }

      dto.issuedById = currentUser.id;
      dto.seasonId = season.id;

      let penalty = await this.penaltyRepo.create(dto);

      penalty = await this.penaltyFilesResolver.resolve(penalty);

      this.pushNotificationService.sendToDevice({
        title: 'تم إنشاء عقوبة',
        body: `تم إنشاء عقوبة جديدة للك لمعرفة التفاصيل اضغط هنا`,
        FCMToken: user.FCMToken,
        data: `/penalty?id=${penalty.id}`,
        readOrNot: false,
        eventDate: penalty.createdAt,
      });

      return penalty;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
