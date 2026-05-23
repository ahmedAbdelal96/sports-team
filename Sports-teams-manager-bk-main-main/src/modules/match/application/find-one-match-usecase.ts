import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import {
  IMatchRepository,
  MATCH_REPOSITORY,
} from '../domain/match.repository.interface';
import { MatchFilesResolver } from '../infrastructure/match-files-resolver';

@Injectable()
export class FindOneMatchUseCase {
  constructor(
    @Inject(MATCH_REPOSITORY)
    private readonly matchRepo: IMatchRepository,
    private readonly matchFilesResolver: MatchFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string) {
    try {
      const match = await this.matchRepo.findById(id);
      if (!match) {
        throw new NotFoundException('Match not found');
      }

      return await this.matchFilesResolver.resolve(match);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
