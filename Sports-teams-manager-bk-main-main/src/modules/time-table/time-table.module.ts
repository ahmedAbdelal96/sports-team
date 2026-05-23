import { Module } from '@nestjs/common';
import { NotificationModule } from '../notification/notification.module';
import { SeasonModule } from '../season/season.module';
import { StorageModule } from '../storage/storage.module';
import { CreateTimeTableUseCase } from './application/create-time-table.usecase';
import { DeleteTimeTableDocumentsUseCase } from './application/delete-time-table-documents-usecase';
import { DeleteTimeTableUseCase } from './application/delete-time-table-usercase';
import { FindOneTimeTableUseCase } from './application/find-one-time-table-usecase';
import { FindTimeTablesUseCase } from './application/find-time-table-usecase';
import { UpdateTimeTableUseCase } from './application/update-time-table.usecase';
import { TIME_TABLE_REPOSITORY } from './domain/time-table.repository.interface';
import { TimeTableFilesResolver } from './infrastructure/time-table-files-resolver';
import { TimeTableMapper } from './infrastructure/time-table.mapper';
import { TimeTableRepository } from './infrastructure/time-table.repository';
import { TimeTableController } from './presentation/time-table.controller';
@Module({
  imports: [StorageModule, SeasonModule, NotificationModule],
  controllers: [TimeTableController],
  providers: [
    TimeTableMapper,
    CreateTimeTableUseCase,
    DeleteTimeTableUseCase,
    FindOneTimeTableUseCase,
    FindTimeTablesUseCase,
    UpdateTimeTableUseCase,
    DeleteTimeTableDocumentsUseCase,
    TimeTableFilesResolver,
    { provide: TIME_TABLE_REPOSITORY, useClass: TimeTableRepository },
  ],
  exports: [TIME_TABLE_REPOSITORY],
})
export class TimeTableModule {}
