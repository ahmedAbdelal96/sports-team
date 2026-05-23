import { ConflictException, Inject, Injectable } from '@nestjs/common';
import {
  IRoleRepository,
  ROLE_REPOSITORY,
} from 'src/modules/roles & permissions/roles/domain/role.repository.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';

@Injectable()
export class DeleteRoleUseCase {
  constructor(
    @Inject(ROLE_REPOSITORY)
    private readonly roleRepo: IRoleRepository,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(ids: string[], currentUser: CurrentUser) {
    try {
      const roles = await this.roleRepo.findByIds(ids);
      if (!roles.length) {
        throw new ConflictException('Roles not found');
      }

      roles.forEach((role) => {
        if (role.users.length) {
          throw new ConflictException(
            ` Role ${role.name} has users assigned to it`,
          );
        }
      });

      await this.roleRepo.deleteByIds(ids);
      return { message: 'Role deleted successfully' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
