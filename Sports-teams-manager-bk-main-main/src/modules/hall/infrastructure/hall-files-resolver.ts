import { Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { Hall } from '../domain/hall.entity';

@Injectable()
export class HallsFilesResolver {
  constructor(
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
  ) {}

  async resolve(hall: Hall): Promise<Hall> {
    if (hall.images) {
      hall.images = await Promise.all(
        hall.images.map(async (image) => {
          return await this.storageService.getFileLink(
            FilesLocationsEnum.hallsFiles,
            image,
          );
        }),
      );
    }

    if (hall.club) {
      if (hall.club.logo) {
        hall.club.logo = await this.storageService.getFileLink(
          FilesLocationsEnum.clubsLogos,
          hall.club.logo,
        );
      }
    }

    return hall;
  }
}
