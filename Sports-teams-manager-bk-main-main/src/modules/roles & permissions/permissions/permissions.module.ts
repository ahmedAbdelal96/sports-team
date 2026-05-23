import { Module } from '@nestjs/common';
import { PermissionsController } from 'src/modules/roles & permissions/permissions/presentation/permissions.controller';
import { PermissionMapper } from './infrastructure/permissions.mapper';
import { PERMISSIONS_REPOSITORY } from 'src/modules/roles & permissions/permissions/domain/permission.repository.interface';
import { PermissionRepository } from './infrastructure/permissions.repository';
import { FindPermissionsUseCase } from './application/get-permissions.usecase';

@Module({
  imports: [],
  controllers: [PermissionsController],
  providers: [
    PermissionMapper,
    FindPermissionsUseCase,
    { provide: PERMISSIONS_REPOSITORY, useClass: PermissionRepository },
  ],
  exports: [PERMISSIONS_REPOSITORY],
})
export class PermissionsModule {}
