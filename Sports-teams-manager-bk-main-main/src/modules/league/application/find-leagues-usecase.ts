import { Inject, Injectable } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  ILeagueRepository,
  LEAGUE_REPOSITORY,
} from '../domain/league.repository.interface';
import { LeagueFilesResolver } from '../infrastructure/league-files-resolver';
@Injectable()
export class FindLeaguesUseCase {
  constructor(
    @Inject(LEAGUE_REPOSITORY)
    private readonly leagueRepo: ILeagueRepository,
    private readonly leagueFilesResolver: LeagueFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  // TODO add query type
  async execute(query: any, currentUser: CurrentUser) {
    try {
      const { data, pageCount, localCount, globalCount } =
        await this.leagueRepo.findAll(query, currentUser);

      return {
        data: await Promise.all(
          data.map((league) => this.leagueFilesResolver.resolve(league)),
        ),
        pageCount,
        localCount,
        globalCount,
      };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
