import { Module } from '@nestjs/common';
import { StorageModule } from '../storage/storage.module';
import { CreateTeamUseCase } from './application/create-team.usecase';
import { DeleteTeamLogoUseCase } from './application/delete-team-logo-usecase';
import { DeleteTeamsUseCase } from './application/delete-team-usercase';
import { FindOneTeamUseCase } from './application/find-one-team-usecase';
import { FindTeamsUseCase } from './application/find-teams-usecase';
import { UpdateTeamUseCase } from './application/update-team.usecase';
import { TEAM_REPOSITORY } from './domain/team.repository.interface';
import { TeamFilesResolver } from './infrastructure/team-files-resolver';
import { TeamMapper } from './infrastructure/team.mapper';
import { TeamRepository } from './infrastructure/team.repository';
import { TeamController } from './presentation/team.controller';

@Module({
  imports: [StorageModule],
  controllers: [TeamController],
  providers: [
    TeamMapper,
    CreateTeamUseCase,
    DeleteTeamsUseCase,
    FindOneTeamUseCase,
    FindTeamsUseCase,
    UpdateTeamUseCase,
    DeleteTeamLogoUseCase,
    TeamFilesResolver,
    { provide: TEAM_REPOSITORY, useClass: TeamRepository },
  ],
  exports: [TEAM_REPOSITORY],
})
export class TeamModule {}
