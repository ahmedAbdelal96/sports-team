import { Module } from '@nestjs/common';
import { StorageModule } from '../storage/storage.module';
import { CreateSportUseCase } from './application/create-sport.usecase';
import { DeleteSportLogoUseCase } from './application/delete-sport-logo-usecase';
import { DeleteSportsUseCase } from './application/delete-sports-usercase';
import { FindOneSportUseCase } from './application/find-one-sport-usecase';
import { FindSportsUseCase } from './application/find-sports-usecase';
import { UpdateSportUseCase } from './application/update-sport.usecase';
import { SPORTS_REPOSITORY } from './domain/sport.repository.interface';
import { SportMapper } from './infrastructure/sport.mapper';
import { SportRepository } from './infrastructure/sport.repository';
import { SportsFilesResolver } from './infrastructure/sports-files-resolver';
import { SportController } from './presentation/sport.controller';
@Module({
  imports: [StorageModule],
  controllers: [SportController],
  providers: [
    SportMapper,
    CreateSportUseCase,
    DeleteSportsUseCase,
    FindOneSportUseCase,
    FindSportsUseCase,
    UpdateSportUseCase,
    DeleteSportLogoUseCase,
    SportsFilesResolver,
    { provide: SPORTS_REPOSITORY, useClass: SportRepository },
  ],
  exports: [SPORTS_REPOSITORY],
})
export class SportModule {}
