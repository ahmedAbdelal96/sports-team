import { Module } from '@nestjs/common';
import { PermissionsModule } from './permissions/permissions.module';
import { RoleModule } from './roles/role.module';

@Module({
  imports: [PermissionsModule, RoleModule],
  exports: [PermissionsModule, RoleModule],
})
export class AuthorityModule {}
