import { Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { Club } from '../domain/club.entity';

@Injectable()
export class ClubFilesResolver {
  constructor(
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
  ) {}

  async resolve(club: Club): Promise<Club> {
    if (club.logo) {
      club.logo = await this.storageService.getFileLink(
        FilesLocationsEnum.clubsLogos,
        club.logo,
      );
    }

    if (club.teams) {
      club.teams = await Promise.all(
        club.teams.map(async (team) => {
          if (team.logo) {
            team.logo = await this.storageService.getFileLink(
              FilesLocationsEnum.teamsLogos,
              team.logo,
            );
          }

          if (team.users) {
            team.users = await Promise.all(
              team.users.map(async (user) => {
                if (user.avatar) {
                  user.avatar = await this.storageService.getFileLink(
                    FilesLocationsEnum.usersAvatars,
                    user.avatar,
                  );
                }
                return user;
              }),
            );
          }
          return team;
        }),
      );
    }

    if (club.sports) {
      club.sports = await Promise.all(
        club.sports.map(async (sport) => {
          if (sport.logo) {
            sport.logo = await this.storageService.getFileLink(
              FilesLocationsEnum.sportsLogos,
              sport.logo,
            );
          }
          return sport;
        }),
      );
    }

    return club;
  }
}
