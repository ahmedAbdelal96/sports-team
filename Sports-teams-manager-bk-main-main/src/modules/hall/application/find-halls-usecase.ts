import { Inject, Injectable } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  HALL_REPOSITORY,
  IHallRepository,
} from '../domain/hall.repository.interface';
import { HallsFilesResolver } from '../infrastructure/hall-files-resolver';
@Injectable()
export class FindHallsUseCase {
  constructor(
    @Inject(HALL_REPOSITORY)
    private readonly hallRepo: IHallRepository,
    private readonly hallsFilesResolver: HallsFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  // TODO add query type
  async execute(query: any, currentUser: CurrentUser) {
    try {
      const { data, pageCount } = await this.hallRepo.findAll(
        query,
        currentUser,
      );

      return {
        data: await Promise.all(
          data.map((hall) => this.hallsFilesResolver.resolve(hall)),
        ),
        pageCount,
      };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
