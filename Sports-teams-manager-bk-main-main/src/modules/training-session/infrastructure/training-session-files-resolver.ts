import { Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { TrainingSession } from '../domain/training-session.entity';

@Injectable()
export class TrainingSessionFilesResolver {
  constructor(
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
  ) {}

  async resolve(trainingSession: TrainingSession): Promise<TrainingSession> {
    if (trainingSession.team) {
      if (trainingSession.team.logo) {
        trainingSession.team.logo = await this.storageService.getFileLink(
          FilesLocationsEnum.teamsLogos,
          trainingSession.team.logo,
        );
      }
    }

    if (trainingSession.hall) {
      if (
        trainingSession.hall.images &&
        trainingSession.hall.images.length > 0
      ) {
        trainingSession.hall.images = await Promise.all(
          trainingSession.hall.images.map(async (image) => {
            return await this.storageService.getFileLink(
              FilesLocationsEnum.hallsFiles,
              image,
            );
          }),
        );
      }
    }

    return trainingSession;
  }
}
