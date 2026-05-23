import { Module } from '@nestjs/common';
import { StorageModule } from '../storage/storage.module';
import { CreateClubUseCase } from './application/create-club.usecase';
import { DeleteClubLogoUseCase } from './application/delete-club-logo-usecase';
import { DeleteClubsUseCase } from './application/delete-clubs-usercase';
import { FindClubsUseCase } from './application/find-clubs-usecase';
import { FindOneClubUseCase } from './application/find-one-club-usecase';
import { UpdateClubUseCase } from './application/update-club.usecase';
import { CLUB_REPOSITORY } from './domain/club.repository.interface';
import { ClubFilesResolver } from './infrastructure/club-files-resolver';
import { ClubMapper } from './infrastructure/club.mapper';
import { ClubRepository } from './infrastructure/club.repository';
import { ClubController } from './presentation/club.controller';
@Module({
  imports: [StorageModule],
  controllers: [ClubController],
  providers: [
    ClubMapper,
    CreateClubUseCase,
    DeleteClubsUseCase,
    FindOneClubUseCase,
    FindClubsUseCase,
    UpdateClubUseCase,
    DeleteClubLogoUseCase,
    ClubFilesResolver,
    { provide: CLUB_REPOSITORY, useClass: ClubRepository },
  ],
  exports: [CLUB_REPOSITORY],
})
export class ClubModule {}
