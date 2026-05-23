import { Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { Sport } from '../domain/sport.entity';

@Injectable()
export class SportsFilesResolver {
  constructor(
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
  ) {}

  async resolve(sport: Sport): Promise<Sport> {
    if (sport.logo) {
      sport.logo = await this.storageService.getFileLink(
        FilesLocationsEnum.sportsLogos,
        sport.logo,
      );
    }

    if (sport.teams) {
      sport.teams = await Promise.all(
        sport.teams.map(async (team) => {
          if (team.logo) {
            team.logo = await this.storageService.getFileLink(
              FilesLocationsEnum.teamsLogos,
              team.logo,
            );
          }
          if (team.club) {
            team.club.logo = await this.storageService.getFileLink(
              FilesLocationsEnum.clubsLogos,
              team.club.logo,
            );
          }
          return team;
        }),
      );
    }

    if (sport.clubs) {
      sport.clubs = await Promise.all(
        sport.clubs.map(async (club) => {
          if (club.logo) {
            club.logo = await this.storageService.getFileLink(
              FilesLocationsEnum.clubsLogos,
              club.logo,
            );
          }
          return club;
        }),
      );
    }

    return sport;
  }
}
