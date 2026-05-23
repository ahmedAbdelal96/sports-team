import { Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { Injury } from '../domain/injury.entity';

@Injectable()
export class InjuryFilesResolver {
  constructor(
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
  ) {}

  async resolve(injury: Injury): Promise<Injury> {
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

    if (injury.user) {
      if (injury.user.avatar) {
        injury.user.avatar = await this.storageService.getFileLink(
          FilesLocationsEnum.usersAvatars,
          injury.user.avatar,
        );
      }
    }

    if (injury.team) {
      if (injury.team.logo) {
        injury.team.logo = await this.storageService.getFileLink(
          FilesLocationsEnum.teamsLogos,
          injury.team.logo,
        );
      }
    }

    return injury;
  }
}
