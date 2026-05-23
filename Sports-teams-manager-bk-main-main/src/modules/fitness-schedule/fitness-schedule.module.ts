import { Module } from '@nestjs/common';
import { NotificationModule } from '../notification/notification.module';
import { SeasonModule } from '../season/season.module';
import { StorageModule } from '../storage/storage.module';
import { UserModule } from '../user/user.module';
import { CreateFitnessScheduleUseCase } from './application/create-fitness-schedule.usecase';
import { DeleteFitnessScheduleDocumentsUseCase } from './application/delete-fitness-schedule-documents-usecase';
import { DeleteFitnessScheduleUseCase } from './application/delete-fitness-schedule-usecase';
import { FindFitnessSchedulesByUserIdUseCase } from './application/find-fitness-schedules-by-user-id.usecase';
import { FindFitnessSchedulesUseCase } from './application/find-fitness-schedules-usecase';
import { FindOneFitnessScheduleUseCase } from './application/find-one-fitness-schedule-usecase';
import { UpdateFitnessScheduleUseCase } from './application/update-fitness-schedule.usecase';
import { FITNESS_SCHEDULE_REPOSITORY } from './domain/fitness-schedule.repository.interface';
import { FitnessScheduleFilesResolver } from './infrastructure/fitness-schedule-files-resolver';
import { FitnessScheduleMapper } from './infrastructure/fitness-schedule.mapper';
import { FitnessScheduleRepository } from './infrastructure/fitness-schedule.repository';
import { FitnessScheduleController } from './presentation/fitness-schedule.controller';

@Module({
  imports: [StorageModule, UserModule, SeasonModule, NotificationModule],
  controllers: [FitnessScheduleController],
  providers: [
    FitnessScheduleMapper,
    CreateFitnessScheduleUseCase,
    DeleteFitnessScheduleUseCase,
    FindOneFitnessScheduleUseCase,
    FindFitnessSchedulesUseCase,
    FindFitnessSchedulesByUserIdUseCase,
    UpdateFitnessScheduleUseCase,
    DeleteFitnessScheduleDocumentsUseCase,
    FitnessScheduleFilesResolver,
    {
      provide: FITNESS_SCHEDULE_REPOSITORY,
      useClass: FitnessScheduleRepository,
    },
  ],
  exports: [FITNESS_SCHEDULE_REPOSITORY],
})
export class FitnessScheduleModule {}
