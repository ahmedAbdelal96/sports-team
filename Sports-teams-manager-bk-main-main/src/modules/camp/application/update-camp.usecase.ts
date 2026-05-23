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
import { Camp } from '../domain/camp.entity';
import {
  CAMP_REPOSITORY,
  ICampRepository,
} from '../domain/camp.repository.interface';
import { CampFilesResolver } from '../infrastructure/camp-file-resolver';

@Injectable()
export class UpdateCampUseCase {
  constructor(
    @Inject(CAMP_REPOSITORY)
    private readonly campRepo: ICampRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly campFilesResolver: CampFilesResolver,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(
    id: string,
    input: Camp,
    currentUser: CurrentUser,
    files?: Express.Multer.File[],
  ) {
    try {
      const { id: _, ...rest } = input;

      const camp = await this.campRepo.findById(id);

      if (!camp) {
        throw new ConflictException({
          message: 'Camp not found',
          fieldErrors: { id: 'Camp not found' },
        });
      }

      if (files) {
        const documentsUUID = await Promise.all(
          files.map((file) =>
            this.storageService.upload(FilesLocationsEnum.campFiles, file),
          ),
        );
        rest.documents = [...camp.documents, ...documentsUUID];
      }

      const updatedCamp = await this.campRepo.update(id, rest);

      this.pushNotificationService.sendToTopic({
        title: 'تم تعديل معسكر',
        body: `تم تعديل معسكر سابق لك لمعرفة التفاصيل اضغط هنا`,
        topic: updatedCamp.teamId,
        data: `/camp?id=${updatedCamp.id}`,
        readOrNot: false,
        eventDate: updatedCamp.createdAt,
      });

      return await this.campFilesResolver.resolve(updatedCamp);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
