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
import { Injury } from '../domain/injury.entity';
import {
  IInjuryRepository,
  INJURY_REPOSITORY,
} from '../domain/injury.repository.interface';
import { InjuryFilesResolver } from '../infrastructure/injury-files-resolver';
@Injectable()
export class UpdateInjuryUseCase {
  constructor(
    @Inject(INJURY_REPOSITORY)
    private readonly injuryRepo: IInjuryRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly injuryFilesResolver: InjuryFilesResolver,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(
    id: string,
    input: Injury,
    currentUser: CurrentUser,
    files?: Express.Multer.File[],
  ) {
    try {
      const { id: _, ...rest } = input;

      const injury = await this.injuryRepo.findById(id);

      if (!injury) {
        throw new ConflictException({
          message: 'Injury not found',
          fieldErrors: { id: 'Injury not found' },
        });
      }

      if (files) {
        const documentsUUID = await Promise.all(
          files.map((file) =>
            this.storageService.upload(FilesLocationsEnum.usersInjuries, file),
          ),
        );
        rest.documents = [...injury.documents, ...documentsUUID];
      }

      const updatedInjury = await this.injuryRepo.update(id, rest);

      this.pushNotificationService.sendToDevice({
        title: 'تم تعديل إصابة',
        body: `تم تعديل إصابة سابقة للك لمعرفة التفاصيل اضغط هنا`,
        FCMToken: updatedInjury.user.FCMToken,
        data: `/injury?id=${updatedInjury.id}`,
        readOrNot: false,
        eventDate: updatedInjury.createdAt,
      });

      return await this.injuryFilesResolver.resolve(updatedInjury);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
