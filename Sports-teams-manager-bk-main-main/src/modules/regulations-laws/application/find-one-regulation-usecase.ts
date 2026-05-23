import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import {
  IRegulationsAndLawsRepository,
  REGULATIONS_AND_LAWS_REPOSITORY,
} from '../domain/regulations.repository.interface';
import { RegulationsAndLawsFilesResolver } from '../infrastructure/regulations-files-resolver';

@Injectable()
export class FindOneRegulationsAndLawsUseCase {
  constructor(
    @Inject(REGULATIONS_AND_LAWS_REPOSITORY)
    private readonly regulationsRepo: IRegulationsAndLawsRepository,
    private readonly regulationsFilesResolver: RegulationsAndLawsFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string) {
    try {
      const regulationsAndLaws = await this.regulationsRepo.findById(id);
      if (!regulationsAndLaws) {
        throw new NotFoundException('Regulations and Laws not found');
      }

      return await this.regulationsFilesResolver.resolve(regulationsAndLaws);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
