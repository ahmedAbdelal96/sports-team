import { Inject, Injectable } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import {
  IInjuryRepository,
  INJURY_REPOSITORY,
} from '../domain/injury.repository.interface';
import { InjuryFilesResolver } from '../infrastructure/injury-files-resolver';

@Injectable()
export class FindInjuriesByUserIdUseCase {
  constructor(
    @Inject(INJURY_REPOSITORY)
    private readonly injuryRepo: IInjuryRepository,
    private readonly injuryFilesResolver: InjuryFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(userId: string) {
    try {
      const injuries = await this.injuryRepo.findByUserId(userId);

      return await Promise.all(
        injuries.map((injury) => this.injuryFilesResolver.resolve(injury)),
      );
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
