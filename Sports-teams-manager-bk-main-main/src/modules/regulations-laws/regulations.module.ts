import { Module } from '@nestjs/common';
import { NotificationModule } from '../notification/notification.module';
import { SeasonModule } from '../season/season.module';
import { StorageModule } from '../storage/storage.module';
import { CreateRegulationsAndLawsUseCase } from './application/create-regulation.usecase';
import { DeleteRegulationsAndLawsDocumentsUseCase } from './application/delete-regulation-documents-usecase';
import { DeleteRegulationsAndLawsUseCase } from './application/delete-regulation-usercase';
import { FindOneRegulationsAndLawsUseCase } from './application/find-one-regulation-usecase';
import { FindRegulationsAndLawsUseCase } from './application/find-regulation-usecase';
import { UpdateRegulationsAndLawsUseCase } from './application/update-regulation.usecase';
import { REGULATIONS_AND_LAWS_REPOSITORY } from './domain/regulations.repository.interface';
import { RegulationsAndLawsFilesResolver } from './infrastructure/regulations-files-resolver';
import { RegulationsAndLawsMapper } from './infrastructure/regulations.mapper';
import { RegulationsAndLawsRepository } from './infrastructure/regulationsrepository';
import { RegulationsAndLawsController } from './presentation/regulations.controller';
@Module({
  imports: [StorageModule, SeasonModule, NotificationModule],
  controllers: [RegulationsAndLawsController],
  providers: [
    RegulationsAndLawsMapper,
    CreateRegulationsAndLawsUseCase,
    DeleteRegulationsAndLawsUseCase,
    FindOneRegulationsAndLawsUseCase,
    FindRegulationsAndLawsUseCase,
    UpdateRegulationsAndLawsUseCase,
    DeleteRegulationsAndLawsDocumentsUseCase,
    RegulationsAndLawsFilesResolver,
    {
      provide: REGULATIONS_AND_LAWS_REPOSITORY,
      useClass: RegulationsAndLawsRepository,
    },
  ],
  exports: [REGULATIONS_AND_LAWS_REPOSITORY],
})
export class RegulationsAndLawsModule {}
