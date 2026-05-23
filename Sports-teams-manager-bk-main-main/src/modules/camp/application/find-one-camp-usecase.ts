import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import {
  CAMP_REPOSITORY,
  ICampRepository,
} from '../domain/camp.repository.interface';
import { CampFilesResolver } from '../infrastructure/camp-file-resolver';

@Injectable()
export class FindOneCampUseCase {
  constructor(
    @Inject(CAMP_REPOSITORY)
    private readonly campRepo: ICampRepository,
    private readonly campFilesResolver: CampFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string) {
    try {
      const camp = await this.campRepo.findById(id);
      if (!camp) {
        throw new NotFoundException('Camp not found');
      }

      return await this.campFilesResolver.resolve(camp);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
