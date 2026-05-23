import { Module } from '@nestjs/common';
import { NotificationModule } from '../notification/notification.module';
import { SeasonModule } from '../season/season.module';
import { StorageModule } from '../storage/storage.module';
import { CreateLeagueUseCase } from './application/create-league.usecase';
import { DeleteLeagueUseCase } from './application/delete-league-usercase';
import { FindLeaguesUseCase } from './application/find-leagues-usecase';
import { FindOneLeagueUseCase } from './application/find-one-league-usecase';
import { UpdateLeagueUseCase } from './application/update-league.usecase';
import { LEAGUE_REPOSITORY } from './domain/league.repository.interface';
import { LeagueFilesResolver } from './infrastructure/league-files-resolver';
import { LeagueMapper } from './infrastructure/league.mapper';
import { LeagueRepository } from './infrastructure/league.repository';
import { LeagueController } from './presentation/league.controller';
@Module({
  imports: [StorageModule, SeasonModule, NotificationModule],
  controllers: [LeagueController],
  providers: [
    LeagueMapper,
    CreateLeagueUseCase,
    DeleteLeagueUseCase,
    FindOneLeagueUseCase,
    FindLeaguesUseCase,
    UpdateLeagueUseCase,
    LeagueFilesResolver,
    {
      provide: LEAGUE_REPOSITORY,
      useClass: LeagueRepository,
    },
  ],
  exports: [LEAGUE_REPOSITORY],
})
export class LeagueModule {}
