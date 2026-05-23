import { Inject, Injectable } from '@nestjs/common';
import {
  IPermissionRepository,
  PERMISSIONS_REPOSITORY,
} from 'src/modules/roles & permissions/permissions/domain/permission.repository.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';

@Injectable()
export class FindPermissionsUseCase {
  constructor(
    @Inject(PERMISSIONS_REPOSITORY)
    private readonly permissionRepo: IPermissionRepository,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(currentUser: CurrentUser) {
    try {
      let permissions = await this.permissionRepo.findAll();
      const filteredPermissions = permissions.filter(
        (permission) => permission.privateRole === false,
      );
      return filteredPermissions;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
