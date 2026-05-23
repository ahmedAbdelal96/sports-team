import { Inject, Injectable } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  IMatchRepository,
  MATCH_REPOSITORY,
} from '../domain/match.repository.interface';
import { MatchFilesResolver } from '../infrastructure/match-files-resolver';
@Injectable()
export class FindMatchesUseCase {
  constructor(
    @Inject(MATCH_REPOSITORY)
    private readonly matchRepo: IMatchRepository,
    private readonly matchFilesResolver: MatchFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  // TODO add query type
  async execute(query: any, currentUser: CurrentUser) {
    try {
      const { data, pageCount, winCount, loseCount, drawCount, totalCount } =
        await this.matchRepo.findAll(query, currentUser);

      return {
        data: await Promise.all(
          data.map((match) => this.matchFilesResolver.resolve(match)),
        ),
        pageCount,
        winCount,
        loseCount,
        drawCount,
        totalCount,
      };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
