import { Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { Match } from '../domain/match.entity';

@Injectable()
export class MatchFilesResolver {
  constructor(
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
  ) {}

  async resolve(match: Match): Promise<Match> {
    if (match.documents && match.documents.length > 0) {
      match.documents = await Promise.all(
        match.documents.map(async (document) => {
          return await this.storageService.getFileLink(
            FilesLocationsEnum.matchesFiles,
            document,
          );
        }),
      );
    }

    if (match.team) {
      if (match.team.logo) {
        match.team.logo = await this.storageService.getFileLink(
          FilesLocationsEnum.teamsLogos,
          match.team.logo,
        );
      }
    }

    if (match.hall) {
      if (match.hall.images && match.hall.images.length > 0) {
        match.hall.images = await Promise.all(
          match.hall.images.map(async (image) => {
            return await this.storageService.getFileLink(
              FilesLocationsEnum.hallsFiles,
              image,
            );
          }),
        );
      }
    }

    if (match.injuries && match.injuries.length > 0) {
      await Promise.all(
        match.injuries.map(async (injury) => {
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
        }),
      );
    }

    if (match.penalties && match.penalties.length > 0) {
      await Promise.all(
        match.penalties.map(async (penalty) => {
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
        }),
      );
    }

    return match;
  }
}
