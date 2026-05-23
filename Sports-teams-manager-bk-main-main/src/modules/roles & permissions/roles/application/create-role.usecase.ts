import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { PermissionsEnum } from 'src/enums/permissions.enum';
import {
  IPermissionRepository,
  PERMISSIONS_REPOSITORY,
} from 'src/modules/roles & permissions/permissions/domain/permission.repository.interface';
import {
  IRoleRepository,
  ROLE_REPOSITORY,
} from 'src/modules/roles & permissions/roles/domain/role.repository.interface';
import { Role } from 'src/modules/roles & permissions/roles/domain/roles.entity';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';

@Injectable()
export class CreateRoleUseCase {
  constructor(
    @Inject(ROLE_REPOSITORY)
    private readonly roleRepo: IRoleRepository,
    @Inject(PERMISSIONS_REPOSITORY)
    private readonly permissionRepo: IPermissionRepository,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(input: Role, currentUser: CurrentUser) {
    try {
      const selectedPermissions = await this.permissionRepo.findByIds(
        input.permissionsIds,
      );

      const hasPrivatePermissions = selectedPermissions.some(
        (p) => p.privateRole,
      );

      if (hasPrivatePermissions) {
        if (
          !currentUser.permissions.includes(PermissionsEnum.owners_permissions)
        ) {
          throw new ConflictException(
            'You do not have permission to manage private permissions',
          );
        }
      }

      await this.validateUniqueRole(input.name);
      let created = await this.roleRepo.create(input);
      return created;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }

  private async validateUniqueRole(name: string) {
    const role = await this.roleRepo.findByName(name);
    if (role) {
      throw new ConflictException(`Name already exists`);
    }
  }
}
