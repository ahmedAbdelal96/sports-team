import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { Team } from '../domain/team.entity';
import {
  ITeamRepository,
  TEAM_REPOSITORY,
} from '../domain/team.repository.interface';
import { TeamFilesResolver } from '../infrastructure/team-files-resolver';

@Injectable()
export class CreateTeamUseCase {
  constructor(
    @Inject(TEAM_REPOSITORY)
    private readonly teamRepo: ITeamRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly teamFilesResolver: TeamFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(dto: Team, file?: Express.Multer.File) {
    try {
      const existingTeam = await this.teamRepo.findByName(dto.name, dto.clubId);

      if (existingTeam) {
        throw new ConflictException({
          message: `Team already exists`,
          fieldErrors: { name: 'Team already exists' },
        });
      }

      let team = await this.teamRepo.create(dto);

      if (file) {
        const logo = await this.storageService.upload(
          FilesLocationsEnum.teamsLogos,
          file,
        );
        dto.logo = logo;
      }

      const updatedTeam = await this.teamRepo.update(team.id, dto);

      return await this.teamFilesResolver.resolve(updatedTeam);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
