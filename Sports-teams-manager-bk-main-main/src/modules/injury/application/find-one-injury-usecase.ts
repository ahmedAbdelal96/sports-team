import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import {
  IInjuryRepository,
  INJURY_REPOSITORY,
} from '../domain/injury.repository.interface';
import { InjuryFilesResolver } from '../infrastructure/injury-files-resolver';

@Injectable()
export class FindOneInjuryUseCase {
  constructor(
    @Inject(INJURY_REPOSITORY)
    private readonly injuryRepo: IInjuryRepository,
    private readonly injuryFilesResolver: InjuryFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string) {
    try {
      const injury = await this.injuryRepo.findById(id);
      if (!injury) {
        throw new NotFoundException('Injury not found');
      }

      return await this.injuryFilesResolver.resolve(injury);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
