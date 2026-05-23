import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import {
  ITrainingSessionRepository,
  TRAINING_SESSION_REPOSITORY,
} from '../domain/training-session.repository.interface';
import { TrainingSessionFilesResolver } from '../infrastructure/training-session-files-resolver';

@Injectable()
export class FindOneTrainingSessionUseCase {
  constructor(
    @Inject(TRAINING_SESSION_REPOSITORY)
    private readonly trainingSessionRepo: ITrainingSessionRepository,
    private readonly trainingSessionFilesResolver: TrainingSessionFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string) {
    try {
      const trainingSession = await this.trainingSessionRepo.findById(id);
      if (!trainingSession) {
        throw new NotFoundException('TrainingSession not found');
      }

      return await this.trainingSessionFilesResolver.resolve(trainingSession);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
