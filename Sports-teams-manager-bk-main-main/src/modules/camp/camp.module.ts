import { Module } from '@nestjs/common';
import { NotificationModule } from '../notification/notification.module';
import { SeasonModule } from '../season/season.module';
import { StorageModule } from '../storage/storage.module';
import { CreateCampTrainingUseCase } from './application/create-camp-training.usecase';
import { CreateCampUseCase } from './application/create-camp.usecase';
import { DeleteCampDocumentsUseCase } from './application/delete-camp-documents-usecase';
import { DeleteCampTrainingUseCase } from './application/delete-camp-training-usecase';
import { DeleteCampUseCase } from './application/delete-camp-usercase';
import { FindCampsUseCase } from './application/find-camps-usecase';
import { FindOneCampUseCase } from './application/find-one-camp-usecase';
import { UpdateCampTrainingUseCase } from './application/update-camp-training.usecase';
import { UpdateCampUseCase } from './application/update-camp.usecase';
import { CAMP_REPOSITORY } from './domain/camp.repository.interface';
import { CampFilesResolver } from './infrastructure/camp-file-resolver';
import { CampTrainingMapper } from './infrastructure/camp-training.mapper';
import { CampMapper } from './infrastructure/camp.mapper';
import { CampRepository } from './infrastructure/camp.repository';
import { CampController } from './presentation/camp.controller';

@Module({
  imports: [StorageModule, SeasonModule, NotificationModule],
  controllers: [CampController],
  providers: [
    CampMapper,
    CampTrainingMapper,
    CampFilesResolver,
    CreateCampUseCase,
    UpdateCampUseCase,
    DeleteCampUseCase,
    FindCampsUseCase,
    FindOneCampUseCase,
    DeleteCampDocumentsUseCase,
    DeleteCampUseCase,
    DeleteCampTrainingUseCase,
    CreateCampTrainingUseCase,
    UpdateCampTrainingUseCase,
    { provide: CAMP_REPOSITORY, useClass: CampRepository },
  ],
  exports: [CAMP_REPOSITORY],
})
export class CampModule {}
