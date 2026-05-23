import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  FITNESS_SCHEDULE_REPOSITORY,
  IFitnessScheduleRepository,
} from '../domain/fitness-schedule.repository.interface';

@Injectable()
export class DeleteFitnessScheduleDocumentsUseCase {
  constructor(
    @Inject(FITNESS_SCHEDULE_REPOSITORY)
    private readonly fitnessScheduleRepo: IFitnessScheduleRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string, currentUser: CurrentUser, fileLink: string) {
    try {
      const fitnessSchedule = await this.fitnessScheduleRepo.findById(id);
      if (!fitnessSchedule) {
        throw new NotFoundException('Fitness Schedule not found');
      }

      const fileUUID = await this.storageService.getFileUUID(fileLink);

      await this.storageService.deleteItem(
        FilesLocationsEnum.usersFitnessSchedules,
        fileUUID,
      );

      const fitnessScheduleDocuments = fitnessSchedule.documents.filter(
        (document) => document !== fileUUID,
      );

      await this.fitnessScheduleRepo.deleteFitnessScheduleDocuments(
        id,
        fitnessScheduleDocuments,
      );
      return { message: 'Fitness Schedule document deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
