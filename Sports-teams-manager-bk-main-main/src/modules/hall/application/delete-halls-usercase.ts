import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  HALL_REPOSITORY,
  IHallRepository,
} from '../domain/hall.repository.interface';

@Injectable()
export class DeleteHallsUseCase {
  constructor(
    @Inject(HALL_REPOSITORY)
    private readonly hallRepo: IHallRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(ids: string[], currentUser: CurrentUser) {
    try {
      const halls = await this.hallRepo.findByIds(ids);
      if (!halls) {
        throw new NotFoundException('Halls not found');
      }

      for (const hall of halls) {
        await Promise.all(
          hall.images.map((image) =>
            this.storageService.deleteItem(
              FilesLocationsEnum.hallsFiles,
              image,
            ),
          ),
        );
      }

      await this.hallRepo.deleteByIds(ids);
      return { message: 'Halls deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
