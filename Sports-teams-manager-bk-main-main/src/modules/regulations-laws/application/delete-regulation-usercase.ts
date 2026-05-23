import { Inject, Injectable, NotFoundException } from '@nestjs/common';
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
import {
  IRegulationsAndLawsRepository,
  REGULATIONS_AND_LAWS_REPOSITORY,
} from '../domain/regulations.repository.interface';

@Injectable()
export class DeleteRegulationsAndLawsUseCase {
  constructor(
    @Inject(REGULATIONS_AND_LAWS_REPOSITORY)
    private readonly regulationsRepo: IRegulationsAndLawsRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(ids: string[], currentUser: CurrentUser) {
    try {
      const regulationsAndLaws = await this.regulationsRepo.findByIds(ids);
      if (!regulationsAndLaws) {
        throw new NotFoundException('Regulations and Laws not found');
      }

      for (const regulationAndLaw of regulationsAndLaws) {
        await Promise.all(
          regulationAndLaw.documents.map((document) =>
            this.storageService.deleteItem(
              FilesLocationsEnum.regulationsAndLawsFiles,
              document,
            ),
          ),
        );
      }

      await this.regulationsRepo.deleteByIds(ids);

      regulationsAndLaws.map((regulationAndLaw) => {
        this.pushNotificationService.sendToTopic({
          title: 'تم حذف القوانين واللوائح',
          body: `تم حذف القوانين واللوائح سابقة للك لمعرفة التفاصيل اضغط هنا`,
          topic: regulationAndLaw.team.id,
          data: `/regulations?id=${regulationAndLaw.id}`,
          readOrNot: false,
          eventDate: regulationAndLaw.createdAt,
        });
      });

      return { message: 'Regulations and Laws deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
