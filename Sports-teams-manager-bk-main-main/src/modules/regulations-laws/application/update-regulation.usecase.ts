import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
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
import { RegulationsAndLaws } from '../domain/regulations.entity';
import {
  IRegulationsAndLawsRepository,
  REGULATIONS_AND_LAWS_REPOSITORY,
} from '../domain/regulations.repository.interface';
import { RegulationsAndLawsFilesResolver } from '../infrastructure/regulations-files-resolver';

@Injectable()
export class UpdateRegulationsAndLawsUseCase {
  constructor(
    @Inject(REGULATIONS_AND_LAWS_REPOSITORY)
    private readonly regulationsRepo: IRegulationsAndLawsRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly regulationsFilesResolver: RegulationsAndLawsFilesResolver,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(
    id: string,
    input: RegulationsAndLaws,
    currentUser: CurrentUser,
    files?: Express.Multer.File[],
  ) {
    try {
      const { id: _, ...rest } = input;

      const regulationsAndLaws = await this.regulationsRepo.findById(id);

      if (!regulationsAndLaws) {
        throw new ConflictException({
          message: 'Regulations and Laws not found',
          fieldErrors: { id: 'Regulations and Laws not found' },
        });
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
        rest.documents = [...regulationsAndLaws.documents, ...documentsUUID];
      }

      const updatedRegulationsAndLaws = await this.regulationsRepo.update(
        id,
        rest,
      );

      this.pushNotificationService.sendToTopic({
        title: 'تم تعديل القوانين واللوائح',
        body: `تم تعديل القوانين واللوائح سابقة للك لمعرفة التفاصيل اضغط هنا`,
        topic: updatedRegulationsAndLaws.team.id,
        data: `/regulations?id=${updatedRegulationsAndLaws.id}`,
        readOrNot: false,
        eventDate: updatedRegulationsAndLaws.createdAt,
      });

      return await this.regulationsFilesResolver.resolve(
        updatedRegulationsAndLaws,
      );
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
