import { Module } from '@nestjs/common';
import { CreateSeasonUseCase } from './application/create-season.usecase';
import { DeleteSeasonsUseCase } from './application/delete-seasons-usercase';
import { FindOneSeasonUseCase } from './application/find-one-season-usecase';
import { FindSeasonsUseCase } from './application/find-seasons-usecase';
import { UpdateSeasonUseCase } from './application/update-season.usecase';
import { SEASON_REPOSITORY } from './domain/season.repository.interface';
import { SeasonMapper } from './infrastructure/season.mapper';
import { SeasonRepository } from './infrastructure/season.repository';
import { SeasonController } from './presentation/season.controller';

@Module({
  imports: [],
  controllers: [SeasonController],
  providers: [
    SeasonMapper,
    CreateSeasonUseCase,
    DeleteSeasonsUseCase,
    FindOneSeasonUseCase,
    FindSeasonsUseCase,
    UpdateSeasonUseCase,
    { provide: SEASON_REPOSITORY, useClass: SeasonRepository },
  ],
  exports: [SEASON_REPOSITORY],
})
export class SeasonModule {}
