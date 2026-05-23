import { Inject, Injectable } from '@nestjs/common';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  ITeamRepository,
  TEAM_REPOSITORY,
} from '../domain/team.repository.interface';
import { TeamFilesResolver } from '../infrastructure/team-files-resolver';

@Injectable()
export class FindTeamsUseCase {
  constructor(
    @Inject(TEAM_REPOSITORY)
    private readonly teamRepo: ITeamRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly teamFilesResolver: TeamFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  // TODO add query type
  async execute(query: any, currentUser: CurrentUser) {
    try {
      const { data, pageCount } = await this.teamRepo.findAll(
        query,
        currentUser,
      );

      return {
        data: await Promise.all(
          data.map(async (team) => await this.teamFilesResolver.resolve(team)),
        ),
        pageCount,
      };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
