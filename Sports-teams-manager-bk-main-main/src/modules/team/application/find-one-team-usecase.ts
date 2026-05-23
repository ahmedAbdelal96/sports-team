import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import {
  ITeamRepository,
  TEAM_REPOSITORY,
} from '../domain/team.repository.interface';
import { TeamFilesResolver } from '../infrastructure/team-files-resolver';
@Injectable()
export class FindOneTeamUseCase {
  constructor(
    @Inject(TEAM_REPOSITORY)
    private readonly teamRepo: ITeamRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly teamFilesResolver: TeamFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string) {
    try {
      const team = await this.teamRepo.findById(id);
      if (!team) {
        throw new NotFoundException('Team not found');
      }

      return await this.teamFilesResolver.resolve(team);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
