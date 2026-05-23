import { Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { Team } from '../domain/team.entity';

@Injectable()
export class TeamFilesResolver {
  constructor(
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
  ) {}

  async resolve(team: Team): Promise<Team> {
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

    if (team.club) {
      if (team.club.logo) {
        team.club.logo = await this.storageService.getFileLink(
          FilesLocationsEnum.clubsLogos,
          team.club.logo,
        );
      }
    }

    if (team.sport) {
      if (team.sport.logo) {
        team.sport.logo = await this.storageService.getFileLink(
          FilesLocationsEnum.sportsLogos,
          team.sport.logo,
        );
      }
    }

    return team;
  }
}
