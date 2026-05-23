import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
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
export class DeleteTeamsUseCase {
  constructor(
    @Inject(TEAM_REPOSITORY)
    private readonly teamRepo: ITeamRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(ids: string[], currentUser: CurrentUser) {
    try {
      const teams = await this.teamRepo.findByIds(ids);
      if (!teams) {
        throw new NotFoundException('Teams not found');
      }

      for (const team of teams) {
        const canDelete = await this.teamRepo.canDeleteTeam(team.id);
        if (!canDelete) {
          throw new BadRequestException('Team has dependencies');
        }
        if (team.logo) {
          await this.storageService.deleteItem(team.id, team.logo);
        }
      }

      await this.teamRepo.deleteByIds(ids);
      return { message: 'Teams deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
