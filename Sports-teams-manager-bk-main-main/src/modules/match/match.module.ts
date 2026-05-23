import { Module } from '@nestjs/common';
import { NotificationModule } from '../notification/notification.module';
import { SeasonModule } from '../season/season.module';
import { StorageModule } from '../storage/storage.module';
import { CreateMatchUseCase } from './application/create-match.usecase';
import { DeleteMatchDocumentsUseCase } from './application/delete-match-documents-usecase';
import { DeleteMatchUseCase } from './application/delete-match-usercase';
import { FindMatchesUseCase } from './application/find-match-usecase';
import { FindOneMatchUseCase } from './application/find-one-match-usecase';
import { UpdateMatchUseCase } from './application/update-match.usecase';
import { MATCH_REPOSITORY } from './domain/match.repository.interface';
import { MatchFilesResolver } from './infrastructure/match-files-resolver';
import { MatchMapper } from './infrastructure/match.mapper';
import { MatchRepository } from './infrastructure/match.repository';
import { MatchController } from './presentation/match.controller';
@Module({
  imports: [StorageModule, SeasonModule, NotificationModule],
  controllers: [MatchController],
  providers: [
    MatchMapper,
    CreateMatchUseCase,
    DeleteMatchUseCase,
    FindOneMatchUseCase,
    FindMatchesUseCase,
    UpdateMatchUseCase,
    DeleteMatchDocumentsUseCase,
    MatchFilesResolver,
    {
      provide: MATCH_REPOSITORY,
      useClass: MatchRepository,
    },
  ],
  exports: [MATCH_REPOSITORY],
})
export class MatchModule {}
