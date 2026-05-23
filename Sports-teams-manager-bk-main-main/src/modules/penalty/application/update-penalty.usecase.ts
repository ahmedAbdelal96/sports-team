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
import { Penalty } from '../domain/penalty.entity';
import {
  IPenaltyRepository,
  PENALTY_REPOSITORY,
} from '../domain/penalty.repository.interface';
import { PenaltyFilesResolver } from '../infrastructure/penalty-files-resolver';

@Injectable()
export class UpdatePenaltyUseCase {
  constructor(
    @Inject(PENALTY_REPOSITORY)
    private readonly penaltyRepo: IPenaltyRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly penaltyFilesResolver: PenaltyFilesResolver,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(
    id: string,
    input: Penalty,
    currentUser: CurrentUser,
    files?: Express.Multer.File[],
  ) {
    try {
      const { id: _, ...rest } = input;

      const penalty = await this.penaltyRepo.findById(id);

      if (!penalty) {
        throw new ConflictException({
          message: 'Penalty not found',
          fieldErrors: { id: 'Penalty not found' },
        });
      }

      if (files) {
        const documentsUUID = await Promise.all(
          files.map((file) =>
            this.storageService.upload(FilesLocationsEnum.usersPenalties, file),
          ),
        );
        rest.documents = [...penalty.documents, ...documentsUUID];
      }

      const updatedPenalty = await this.penaltyRepo.update(id, rest);

      this.pushNotificationService.sendToDevice({
        title: 'تم تعديل عقوبة',
        body: `تم تعديل عقوبة سابقة للك لمعرفة التفاصيل اضغط هنا`,
        FCMToken: updatedPenalty.user.FCMToken,
        data: `/penalty?id=${updatedPenalty.id}`,
        readOrNot: false,
        eventDate: updatedPenalty.createdAt,
      });

      return await this.penaltyFilesResolver.resolve(updatedPenalty);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
