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
import { RegulationsAndLaws } from '../domain/regulations.entity';
import {
  IRegulationsAndLawsRepository,
  REGULATIONS_AND_LAWS_REPOSITORY,
} from '../domain/regulations.repository.interface';
import { RegulationsAndLawsFilesResolver } from '../infrastructure/regulations-files-resolver';

@Injectable()
export class CreateRegulationsAndLawsUseCase {
  constructor(
    @Inject(REGULATIONS_AND_LAWS_REPOSITORY)
    private readonly regulationsRepo: IRegulationsAndLawsRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    @Inject(SEASON_REPOSITORY)
    private readonly seasonRepo: ISeasonRepository,
    private readonly regulationsFilesResolver: RegulationsAndLawsFilesResolver,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(
    dto: RegulationsAndLaws,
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
            this.storageService.upload(
              FilesLocationsEnum.regulationsAndLawsFiles,
              file,
            ),
          ),
        );
        dto.documents = documentsUUID;
      }
      dto.seasonId = season.id;

      let regulationsAndLaws = await this.regulationsRepo.create(dto);

      regulationsAndLaws =
        await this.regulationsFilesResolver.resolve(regulationsAndLaws);

      this.pushNotificationService.sendToTopic({
        title: 'تم إنشاء القوانين واللوائح',
        body: `تم إنشاء القوانين واللوائح جديدة للك لمعرفة التفاصيل اضغط هنا`,
        topic: regulationsAndLaws.team.id,
        data: `/regulations?id=${regulationsAndLaws.id}`,
        readOrNot: false,
        eventDate: regulationsAndLaws.createdAt,
      });

      return regulationsAndLaws;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
