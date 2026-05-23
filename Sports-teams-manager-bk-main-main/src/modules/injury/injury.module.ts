import { Module } from '@nestjs/common';
import { StorageModule } from '../storage/storage.module';

import { NotificationModule } from '../notification/notification.module';
import { SeasonModule } from '../season/season.module';
import { UserModule } from '../user/user.module';
import { CreateInjuryUseCase } from './application/create-injury.usecase';
import { DeleteInjuryDocumentsUseCase } from './application/delete-injury-documents-usecase';
import { DeleteInjuryUseCase } from './application/delete-injury-usercase';
import { FindInjuriesByUserIdUseCase } from './application/find-injuries-by-user-id.usecase';
import { FindInjuriesUseCase } from './application/find-injuries-usecase';
import { FindOneInjuryUseCase } from './application/find-one-injury-usecase';
import { UpdateInjuryUseCase } from './application/update-injury.usecase';
import { INJURY_REPOSITORY } from './domain/injury.repository.interface';
import { InjuryFilesResolver } from './infrastructure/injury-files-resolver';
import { InjuryMapper } from './infrastructure/injury.mapper';
import { InjuryRepository } from './infrastructure/injury.repository';
import { InjuryController } from './presentation/injury.controller';
@Module({
  imports: [StorageModule, UserModule, SeasonModule, NotificationModule],
  controllers: [InjuryController],
  providers: [
    InjuryMapper,
    CreateInjuryUseCase,
    DeleteInjuryUseCase,
    FindOneInjuryUseCase,
    FindInjuriesUseCase,
    FindInjuriesByUserIdUseCase,
    UpdateInjuryUseCase,
    DeleteInjuryDocumentsUseCase,
    InjuryFilesResolver,
    { provide: INJURY_REPOSITORY, useClass: InjuryRepository },
  ],
  exports: [INJURY_REPOSITORY],
})
export class InjuryModule {}
