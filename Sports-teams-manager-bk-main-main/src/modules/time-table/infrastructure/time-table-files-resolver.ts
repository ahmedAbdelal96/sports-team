import { Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { TimeTable } from '../domain/time-table.entity';

@Injectable()
export class TimeTableFilesResolver {
  constructor(
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
  ) {}

  async resolve(timeTable: TimeTable): Promise<TimeTable> {
    if (timeTable.documents) {
      timeTable.documents = await Promise.all(
        timeTable.documents.map(async (document) => {
          return await this.storageService.getFileLink(
            FilesLocationsEnum.timeTableFiles,
            document,
          );
        }),
      );
    }

    if (timeTable.team) {
      if (timeTable.team.logo) {
        timeTable.team.logo = await this.storageService.getFileLink(
          FilesLocationsEnum.teamsLogos,
          timeTable.team.logo,
        );
      }
    }

    return timeTable;
  }
}
