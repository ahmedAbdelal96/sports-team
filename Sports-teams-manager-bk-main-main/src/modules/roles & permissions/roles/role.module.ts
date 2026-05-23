import { Module } from '@nestjs/common';
import { DeleteRoleUseCase } from 'src/modules/roles & permissions/roles/application/delete-role.usecase';
import { CreateRoleUseCase } from 'src/modules/roles & permissions/roles/application/create-role.usecase';
import { FindOneRoleUseCase } from 'src/modules/roles & permissions/roles/application/find-one-role.usecase';
import { ROLE_REPOSITORY } from 'src/modules/roles & permissions/roles/domain/role.repository.interface';
import { RoleRepository } from './infrastructure/role.repository';
import { FindRolesUseCase } from 'src/modules/roles & permissions/roles/application/find-roles.usecase';
import { UpdateRoleUseCase } from 'src/modules/roles & permissions/roles/application/update-role.usecase';
import { RoleMapper } from 'src/modules/roles & permissions/roles/infrastructure/role.mapper';
import { PermissionsModule } from '../permissions/permissions.module';
import { RolesController } from './presentation/roles.controller';

@Module({
  imports: [PermissionsModule],
  controllers: [RolesController],
  providers: [
    RoleMapper,
    DeleteRoleUseCase,
    CreateRoleUseCase,
    UpdateRoleUseCase,
    FindOneRoleUseCase,
    FindRolesUseCase,
    { provide: ROLE_REPOSITORY, useClass: RoleRepository },
  ],
  exports: [ROLE_REPOSITORY],
})
export class RoleModule {}
