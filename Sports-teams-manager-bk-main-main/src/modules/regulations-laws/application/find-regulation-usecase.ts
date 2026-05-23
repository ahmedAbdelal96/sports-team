import { Inject, Injectable } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  IRegulationsAndLawsRepository,
  REGULATIONS_AND_LAWS_REPOSITORY,
} from '../domain/regulations.repository.interface';
import { RegulationsAndLawsFilesResolver } from '../infrastructure/regulations-files-resolver';
@Injectable()
export class FindRegulationsAndLawsUseCase {
  constructor(
    @Inject(REGULATIONS_AND_LAWS_REPOSITORY)
    private readonly regulationsRepo: IRegulationsAndLawsRepository,
    private readonly regulationsFilesResolver: RegulationsAndLawsFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  // TODO add query type
  async execute(query: any, currentUser: CurrentUser) {
    try {
      const { data, pageCount } = await this.regulationsRepo.findAll(
        query,
        currentUser,
      );

      return {
        data: await Promise.all(
          data.map((regulationAndLaw) =>
            this.regulationsFilesResolver.resolve(regulationAndLaw),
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
