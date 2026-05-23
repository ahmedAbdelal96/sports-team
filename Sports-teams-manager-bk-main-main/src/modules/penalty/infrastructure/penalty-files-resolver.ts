import { Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { Penalty } from '../domain/penalty.entity';

@Injectable()
export class PenaltyFilesResolver {
  constructor(
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
  ) {}

  async resolve(penalty: Penalty): Promise<Penalty> {
    if (penalty.documents) {
      penalty.documents = await Promise.all(
        penalty.documents.map(async (document) => {
          return await this.storageService.getFileLink(
            FilesLocationsEnum.usersPenalties,
            document,
          );
        }),
      );
    }

    if (penalty.match) {
      if (penalty.match.hall) {
        penalty.match.hall.logo = await this.storageService.getFileLink(
          FilesLocationsEnum.hallsFiles,
          penalty.match.hall.logo,
        );
      }
    }

    if (penalty.user) {
      if (penalty.user.avatar) {
        penalty.user.avatar = await this.storageService.getFileLink(
          FilesLocationsEnum.usersAvatars,
          penalty.user.avatar,
        );
      }
    }

    if (penalty.issuedBy) {
      if (penalty.issuedBy.avatar) {
        penalty.issuedBy.avatar = await this.storageService.getFileLink(
          FilesLocationsEnum.usersAvatars,
          penalty.issuedBy.avatar,
        );
      }
    }

    if (penalty.team) {
      if (penalty.team.logo) {
        penalty.team.logo = await this.storageService.getFileLink(
          FilesLocationsEnum.teamsLogos,
          penalty.team.logo,
        );
      }
    }
    return penalty;
  }
}
