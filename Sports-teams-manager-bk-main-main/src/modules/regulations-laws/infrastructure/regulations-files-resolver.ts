import { Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { RegulationsAndLaws } from '../domain/regulations.entity';

@Injectable()
export class RegulationsAndLawsFilesResolver {
  constructor(
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
  ) {}

  async resolve(
    regulationsAndLaws: RegulationsAndLaws,
  ): Promise<RegulationsAndLaws> {
    if (regulationsAndLaws.documents) {
      regulationsAndLaws.documents = await Promise.all(
        regulationsAndLaws.documents.map(async (document) => {
          return await this.storageService.getFileLink(
            FilesLocationsEnum.regulationsAndLawsFiles,
            document,
          );
        }),
      );
    }

    if (regulationsAndLaws.team) {
      if (regulationsAndLaws.team.logo) {
        regulationsAndLaws.team.logo = await this.storageService.getFileLink(
          FilesLocationsEnum.teamsLogos,
          regulationsAndLaws.team.logo,
        );
      }
    }

    return regulationsAndLaws;
  }
}
