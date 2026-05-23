import { Inject, Injectable } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import {
  IPenaltyRepository,
  PENALTY_REPOSITORY,
} from '../domain/penalty.repository.interface';
import { PenaltyFilesResolver } from '../infrastructure/penalty-files-resolver';

@Injectable()
export class FindPenaltiesByUserIdUseCase {
  constructor(
    @Inject(PENALTY_REPOSITORY)
    private readonly penaltyRepo: IPenaltyRepository,
    private readonly penaltyFilesResolver: PenaltyFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(userId: string) {
    try {
      const penalties = await this.penaltyRepo.findByUserId(userId);

      return await Promise.all(
        penalties.map((penalty) => this.penaltyFilesResolver.resolve(penalty)),
      );
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
