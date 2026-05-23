import { Inject, Injectable } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  IInjuryRepository,
  INJURY_REPOSITORY,
} from '../domain/injury.repository.interface';
import { InjuryFilesResolver } from '../infrastructure/injury-files-resolver';
@Injectable()
export class FindInjuriesUseCase {
  constructor(
    @Inject(INJURY_REPOSITORY)
    private readonly injuryRepo: IInjuryRepository,
    private readonly injuryFilesResolver: InjuryFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  // TODO add query type
  async execute(query: any, currentUser: CurrentUser) {
    try {
      const { data, pageCount, minor, moderate, severe } =
        await this.injuryRepo.findAll(query, currentUser);

      return {
        data: await Promise.all(
          data.map((injury) => this.injuryFilesResolver.resolve(injury)),
        ),
        pageCount,
        minor,
        moderate,
        severe,
      };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
