import { Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { Camp } from '../domain/camp.entity';

@Injectable()
export class CampFilesResolver {
  constructor(
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
  ) {}

  async resolve(camp: Camp): Promise<Camp> {
    if (camp.documents) {
      camp.documents = await Promise.all(
        camp.documents.map(async (document) => {
          return await this.storageService.getFileLink(
            FilesLocationsEnum.campFiles,
            document,
          );
        }),
      );
    }

    if (camp.team) {
      if (camp.team.logo) {
        camp.team.logo = await this.storageService.getFileLink(
          FilesLocationsEnum.teamsLogos,
          camp.team.logo,
        );
      }
    }

    if (camp.injuries) {
      camp.injuries.forEach(async (injury) => {
        if (injury.documents) {
          injury.documents = await Promise.all(
            injury.documents.map(async (document) => {
              return await this.storageService.getFileLink(
                FilesLocationsEnum.usersInjuries,
                document,
              );
            }),
          );
        }
      });
    }

    return camp;
  }
}
