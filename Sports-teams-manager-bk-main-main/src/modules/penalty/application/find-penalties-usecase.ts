import { Inject, Injectable } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  IPenaltyRepository,
  PENALTY_REPOSITORY,
} from '../domain/penalty.repository.interface';
import { PenaltyFilesResolver } from '../infrastructure/penalty-files-resolver';
@Injectable()
export class FindPenaltiesUseCase {
  constructor(
    @Inject(PENALTY_REPOSITORY)
    private readonly penaltyRepo: IPenaltyRepository,
    private readonly penaltyFilesResolver: PenaltyFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  // TODO add query type
  async execute(query: any, currentUser: CurrentUser) {
    try {
      const { data, pageCount, suspensions, warnings, fines } =
        await this.penaltyRepo.findAll(query, currentUser);

      return {
        data: await Promise.all(
          data.map((penalty) => this.penaltyFilesResolver.resolve(penalty)),
        ),
        pageCount,
        suspensions,
        warnings,
        fines,
      };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
