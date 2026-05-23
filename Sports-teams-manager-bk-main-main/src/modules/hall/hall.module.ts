import { Module } from '@nestjs/common';
import { StorageModule } from '../storage/storage.module';

import { CreateHallUseCase } from './application/create-hall.usecase';
import { DeleteHallFileUseCase } from './application/delete-hall-files-usecase';
import { DeleteHallsUseCase } from './application/delete-halls-usercase';
import { FindHallsUseCase } from './application/find-halls-usecase';
import { FindOneHallUseCase } from './application/find-one-hall-usecase';
import { UpdateHallUseCase } from './application/update-hall.usecase';
import { HALL_REPOSITORY } from './domain/hall.repository.interface';
import { HallsFilesResolver } from './infrastructure/hall-files-resolver';
import { HallMapper } from './infrastructure/hall.mapper';
import { HallRepository } from './infrastructure/hall.repository';
import { HallController } from './presentation/hall.controller';
@Module({
  imports: [StorageModule],
  controllers: [HallController],
  providers: [
    HallMapper,
    CreateHallUseCase,
    DeleteHallsUseCase,
    FindOneHallUseCase,
    FindHallsUseCase,
    UpdateHallUseCase,
    DeleteHallFileUseCase,
    HallsFilesResolver,
    { provide: HALL_REPOSITORY, useClass: HallRepository },
  ],
  exports: [HALL_REPOSITORY],
})
export class HallModule {}
