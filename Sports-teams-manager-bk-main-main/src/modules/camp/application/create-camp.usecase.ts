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
import { Camp } from '../domain/camp.entity';
import {
  CAMP_REPOSITORY,
  ICampRepository,
} from '../domain/camp.repository.interface';
import { CampFilesResolver } from '../infrastructure/camp-file-resolver';

@Injectable()
export class CreateCampUseCase {
  constructor(
    @Inject(CAMP_REPOSITORY)
    private readonly campRepo: ICampRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    @Inject(SEASON_REPOSITORY)
    private readonly seasonRepo: ISeasonRepository,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
    private readonly campFilesResolver: CampFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(
    dto: Camp,
    currentUser: CurrentUser,
    files?: Express.Multer.File[],
  ) {
    try {
      const season = await this.seasonRepo.findCurrentSeason();

      if (!season) {
        throw new BadRequestException('No Current Season is set');
      }

      if (files) {
        const documentsUUID = await Promise.all(
          files.map((file) =>
            this.storageService.upload(FilesLocationsEnum.campFiles, file),
          ),
        );
        dto.documents = documentsUUID;
      }
      dto.seasonId = season.id;

      let camp = await this.campRepo.create(dto);

      camp = await this.campFilesResolver.resolve(camp);

      this.pushNotificationService.sendToTopic({
        title: 'تم إنشاء معسكر جديد',
        body: `تم إنشاء معسكر جديد للمعسكر ${camp.name} لمعرفة التفاصيل اضغط هنا`,
        topic: camp.teamId,
        data: `/camp?id=${camp.id}`,
        readOrNot: false,
        eventDate: camp.createdAt,
      });

      return camp;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
