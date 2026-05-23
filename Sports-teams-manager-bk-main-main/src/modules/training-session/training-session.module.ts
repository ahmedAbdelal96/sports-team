import { Module } from '@nestjs/common';
import { NotificationModule } from '../notification/notification.module';
import { SeasonModule } from '../season/season.module';
import { StorageModule } from '../storage/storage.module';
import { CreateTrainingSessionUseCase } from './application/create-training-session.usecase';
import { DeleteTrainingSessionUseCase } from './application/delete-training-session-usercase';
import { FindOneTrainingSessionUseCase } from './application/find-one-training-session-usecase';
import { FindTrainingSessionsUseCase } from './application/find-training-session-usecase';
import { UpdateTrainingSessionUseCase } from './application/update-training-session.usecase';
import { TRAINING_SESSION_REPOSITORY } from './domain/training-session.repository.interface';
import { TrainingSessionFilesResolver } from './infrastructure/training-session-files-resolver';
import { TrainingSessionMapper } from './infrastructure/training-session.mapper';
import { TrainingSessionRepository } from './infrastructure/training-session.repository';
import { TrainingSessionController } from './presentation/training-session.controller';
@Module({
  imports: [StorageModule, SeasonModule, NotificationModule],
  controllers: [TrainingSessionController],
  providers: [
    TrainingSessionMapper,
    CreateTrainingSessionUseCase,
    DeleteTrainingSessionUseCase,
    FindOneTrainingSessionUseCase,
    FindTrainingSessionsUseCase,
    UpdateTrainingSessionUseCase,
    TrainingSessionFilesResolver,
    {
      provide: TRAINING_SESSION_REPOSITORY,
      useClass: TrainingSessionRepository,
    },
  ],
  exports: [TRAINING_SESSION_REPOSITORY],
})
export class TrainingSessionModule {}
