import { Inject, Injectable } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  ITrainingSessionRepository,
  TRAINING_SESSION_REPOSITORY,
} from '../domain/training-session.repository.interface';
import { TrainingSessionFilesResolver } from '../infrastructure/training-session-files-resolver';
@Injectable()
export class FindTrainingSessionsUseCase {
  constructor(
    @Inject(TRAINING_SESSION_REPOSITORY)
    private readonly trainingSessionRepo: ITrainingSessionRepository,
    private readonly trainingSessionFilesResolver: TrainingSessionFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  // TODO add query type
  async execute(query: any, currentUser: CurrentUser) {
    try {
      const { data, pageCount } = await this.trainingSessionRepo.findAll(
        query,
        currentUser,
      );

      return {
        data: await Promise.all(
          data.map((trainingSession) =>
            this.trainingSessionFilesResolver.resolve(trainingSession),
          ),
        ),
        pageCount,
      };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
