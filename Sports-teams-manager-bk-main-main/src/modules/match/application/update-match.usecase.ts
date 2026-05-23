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
import { Match } from '../domain/match.entity';
import {
  IMatchRepository,
  MATCH_REPOSITORY,
} from '../domain/match.repository.interface';
import { MatchFilesResolver } from '../infrastructure/match-files-resolver';

@Injectable()
export class UpdateMatchUseCase {
  constructor(
    @Inject(MATCH_REPOSITORY)
    private readonly matchRepo: IMatchRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly matchFilesResolver: MatchFilesResolver,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(
    id: string,
    input: Match,
    currentUser: CurrentUser,
    files: Express.Multer.File[],
  ) {
    try {
      const { id: _, ...rest } = input;

      const match = await this.matchRepo.findById(id);

      if (!match) {
        throw new ConflictException({
          message: 'Match not found',
          fieldErrors: { id: 'Match not found' },
        });
      }

      if (files) {
        const documentsUUID = await Promise.all(
          files.map((file) =>
            this.storageService.upload(FilesLocationsEnum.matchesFiles, file),
          ),
        );
        rest.documents = [...match.documents, ...documentsUUID];
      }

      const updatedMatch = await this.matchRepo.update(id, rest);

      this.pushNotificationService.sendToTopic({
        title: 'تم تعديل مباراة',
        body: `تم تعديل مباراة سابقة للك لمعرفة التفاصيل اضغط هنا`,
        topic: updatedMatch.team.id,
        data: `/match?id=${updatedMatch.id}`,
        readOrNot: false,
        eventDate: updatedMatch.createdAt,
      });

      return await this.matchFilesResolver.resolve(updatedMatch);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
