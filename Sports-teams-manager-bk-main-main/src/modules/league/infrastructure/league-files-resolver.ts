import { Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { League } from '../domain/league.entity';

@Injectable()
export class LeagueFilesResolver {
  constructor(
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
  ) {}

  async resolve(league: League): Promise<League> {
    if (league.team) {
      if (league.team.logo) {
        league.team.logo = await this.storageService.getFileLink(
          FilesLocationsEnum.teamsLogos,
          league.team.logo,
        );
      }
    }

    return league;
  }
}
