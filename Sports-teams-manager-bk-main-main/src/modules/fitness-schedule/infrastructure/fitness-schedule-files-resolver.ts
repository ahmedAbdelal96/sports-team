import { Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { FitnessSchedule } from '../domain/fitness-schedule.entity';

@Injectable()
export class FitnessScheduleFilesResolver {
  constructor(
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
  ) {}

  async resolve(fitnessSchedule: FitnessSchedule): Promise<FitnessSchedule> {
    if (fitnessSchedule.documents) {
      fitnessSchedule.documents = await Promise.all(
        fitnessSchedule.documents.map(async (document) => {
          return await this.storageService.getFileLink(
            FilesLocationsEnum.usersFitnessSchedules,
            document,
          );
        }),
      );
    }

    if (fitnessSchedule.user) {
      if (fitnessSchedule.user.avatar) {
        fitnessSchedule.user.avatar = await this.storageService.getFileLink(
          FilesLocationsEnum.usersAvatars,
          fitnessSchedule.user.avatar,
        );
      }
    }

    if (fitnessSchedule.team) {
      if (fitnessSchedule.team.logo) {
        fitnessSchedule.team.logo = await this.storageService.getFileLink(
          FilesLocationsEnum.teamsLogos,
          fitnessSchedule.team.logo,
        );
      }
    }

    return fitnessSchedule;
  }
}
