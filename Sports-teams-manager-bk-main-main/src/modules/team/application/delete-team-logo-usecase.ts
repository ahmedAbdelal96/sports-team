import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  ITeamRepository,
  TEAM_REPOSITORY,
} from '../domain/team.repository.interface';

@Injectable()
export class DeleteTeamLogoUseCase {
  constructor(
    @Inject(TEAM_REPOSITORY)
    private readonly teamRepo: ITeamRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string, currentUser: CurrentUser) {
    try {
      const team = await this.teamRepo.findById(id);
      if (!team) {
        throw new NotFoundException('Team not found');
      }

      if (team.logo) {
        await this.storageService.deleteItem(team.id, team.logo);
      }

      await this.teamRepo.deleteTeamLogo(id);
      return { message: 'Team logo deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
