import { Module } from '@nestjs/common';
import { NotificationModule } from '../notification/notification.module';
import { SeasonModule } from '../season/season.module';
import { StorageModule } from '../storage/storage.module';
import { UserModule } from '../user/user.module';
import { CreatePenaltyUseCase } from './application/create-penalty.usecase';
import { DeletePenaltyDocumentsUseCase } from './application/delete-penalty-documents-usecase';
import { DeletePenaltyUseCase } from './application/delete-penalty-usercase';
import { FindOnePenaltyUseCase } from './application/find-one-penalty-usecase';
import { FindPenaltiesByUserIdUseCase } from './application/find-penalties-by-user-id.usecase';
import { FindPenaltiesUseCase } from './application/find-penalties-usecase';
import { UpdatePenaltyUseCase } from './application/update-penalty.usecase';
import { PENALTY_REPOSITORY } from './domain/penalty.repository.interface';
import { PenaltyFilesResolver } from './infrastructure/penalty-files-resolver';
import { PenaltyMapper } from './infrastructure/penalty.mapper';
import { PenaltyRepository } from './infrastructure/penalty.repository';
import { PenaltyController } from './presentation/penalty.controller';
@Module({
  imports: [StorageModule, UserModule, SeasonModule, NotificationModule],
  controllers: [PenaltyController],
  providers: [
    PenaltyMapper,
    CreatePenaltyUseCase,
    DeletePenaltyUseCase,
    FindOnePenaltyUseCase,
    FindPenaltiesUseCase,
    FindPenaltiesByUserIdUseCase,
    UpdatePenaltyUseCase,
    DeletePenaltyDocumentsUseCase,
    PenaltyFilesResolver,
    { provide: PENALTY_REPOSITORY, useClass: PenaltyRepository },
  ],
  exports: [PENALTY_REPOSITORY],
})
export class PenaltyModule {}
