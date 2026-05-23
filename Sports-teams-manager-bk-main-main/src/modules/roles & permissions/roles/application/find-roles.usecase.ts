import { Inject, Injectable } from '@nestjs/common';
import { PermissionsEnum } from 'src/enums/permissions.enum';
import {
  IRoleRepository,
  ROLE_REPOSITORY,
} from 'src/modules/roles & permissions/roles/domain/role.repository.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import { Role } from '../domain/roles.entity';

@Injectable()
export class FindRolesUseCase {
  constructor(
    @Inject(ROLE_REPOSITORY)
    private readonly roleRepo: IRoleRepository,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(query: any, currentUser: CurrentUser) {
    try {
      console.log('[FindRolesUseCase] Fetching roles');
      let roles = await this.roleRepo.findAll(query, currentUser);
      console.log('[FindRolesUseCase] Fetched roles count:', roles?.length);
      roles.forEach((role: Role) => {
        console.log(
          `[FindRolesUseCase] Role '${role.name}' has ${role.permissions?.length || 0} permissions`,
        );
      });

      if (
        !currentUser.permissions.includes(PermissionsEnum.owners_permissions)
      ) {
        roles = roles.filter(
          (role: Role) =>
            !role.permissions.some(
              (permission) =>
                permission.code === PermissionsEnum.owners_permissions,
            ),
        );
      }
      console.log(
        '[FindRolesUseCase] Returning roles count after filtering:',
        roles?.length,
      );
      return roles;
    } catch (error) {
      console.error('[FindRolesUseCase] Error:', error);
      this.logger.error(error);
      throw error;
    }
  }
}
