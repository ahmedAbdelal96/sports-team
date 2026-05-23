import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import { Team } from '../domain/team.entity';
import {
  ITeamRepository,
  TEAM_REPOSITORY,
} from '../domain/team.repository.interface';
import { TeamFilesResolver } from '../infrastructure/team-files-resolver';

@Injectable()
export class UpdateTeamUseCase {
  constructor(
    @Inject(TEAM_REPOSITORY)
    private readonly teamRepo: ITeamRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
    private readonly teamFilesResolver: TeamFilesResolver,
  ) {}

  async execute(
    id: string,
    input: Team,
    currentUser: CurrentUser,
    file?: Express.Multer.File,
  ) {
    try {
      const { id: dumpId, ...rest } = input;

      const team = await this.teamRepo.findById(id);

      if (!team) {
        throw new ConflictException({
          message: 'Team not found',
          fieldErrors: { id: 'Team not found' },
        });
      }

      const existTeam = await this.teamRepo.findByName(rest.name, team.clubId);

      if (existTeam && existTeam.id !== id) {
        throw new ConflictException({
          message: 'Team already exists',
          fieldErrors: { name: 'Team already exists' },
        });
      }

      if (file) {
        if (team.logo) {
          await this.storageService.deleteItem(
            FilesLocationsEnum.teamsLogos,
            team.logo,
          );
        }
        const logo = await this.storageService.upload(
          FilesLocationsEnum.teamsLogos,
          file,
        );
        rest.logo = logo;
      }

      const updatedTeam = await this.teamRepo.update(id, rest);

      return await this.teamFilesResolver.resolve(updatedTeam);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
