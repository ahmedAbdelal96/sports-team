import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import {
  HALL_REPOSITORY,
  IHallRepository,
} from '../domain/hall.repository.interface';
import { HallsFilesResolver } from '../infrastructure/hall-files-resolver';

@Injectable()
export class FindOneHallUseCase {
  constructor(
    @Inject(HALL_REPOSITORY)
    private readonly hallRepo: IHallRepository,
    private readonly hallsFilesResolver: HallsFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string) {
    try {
      const hall = await this.hallRepo.findById(id);
      if (!hall) {
        throw new NotFoundException('Hall not found');
      }

      return await this.hallsFilesResolver.resolve(hall);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
