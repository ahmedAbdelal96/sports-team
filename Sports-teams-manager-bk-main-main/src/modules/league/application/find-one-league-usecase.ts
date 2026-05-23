import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import {
  ILeagueRepository,
  LEAGUE_REPOSITORY,
} from '../domain/league.repository.interface';
import { LeagueFilesResolver } from '../infrastructure/league-files-resolver';

@Injectable()
export class FindOneLeagueUseCase {
  constructor(
    @Inject(LEAGUE_REPOSITORY)
    private readonly leagueRepo: ILeagueRepository,
    private readonly leagueFilesResolver: LeagueFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string) {
    try {
      const league = await this.leagueRepo.findById(id);
      if (!league) {
        throw new NotFoundException('League not found');
      }

      return await this.leagueFilesResolver.resolve(league);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
