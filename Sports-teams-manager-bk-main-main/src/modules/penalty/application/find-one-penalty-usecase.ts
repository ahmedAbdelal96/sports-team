import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import {
  IPenaltyRepository,
  PENALTY_REPOSITORY,
} from '../domain/penalty.repository.interface';
import { PenaltyFilesResolver } from '../infrastructure/penalty-files-resolver';

@Injectable()
export class FindOnePenaltyUseCase {
  constructor(
    @Inject(PENALTY_REPOSITORY)
    private readonly penaltyRepo: IPenaltyRepository,
    private readonly penaltyFilesResolver: PenaltyFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string) {
    try {
      const penalty = await this.penaltyRepo.findById(id);
      if (!penalty) {
        throw new NotFoundException('Penalty not found');
      }

      return await this.penaltyFilesResolver.resolve(penalty);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
