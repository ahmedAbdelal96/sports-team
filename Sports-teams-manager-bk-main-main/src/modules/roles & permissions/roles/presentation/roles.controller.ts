import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  Req,
} from '@nestjs/common';
import { Request } from 'express';
import { PermissionsEnum } from 'src/enums/permissions.enum';
import { PermissionsMetaData } from 'src/presentation/decorators/permissions.decorator';
import { CreateRoleUseCase } from '../application/create-role.usecase';
import { DeleteRoleUseCase } from '../application/delete-role.usecase';
import { FindOneRoleUseCase } from '../application/find-one-role.usecase';
import { FindRolesUseCase } from '../application/find-roles.usecase';
import { UpdateRoleUseCase } from '../application/update-role.usecase';
import { RoleMapper } from '../infrastructure/role.mapper';
import { CreateRoleVM } from './createRoleVM';
import { RoleVM } from './RoleVM';

@Controller('roles')
export class RolesController {
  constructor(
    private readonly createRoleUseCase: CreateRoleUseCase,
    private readonly UpdateRoleUseCase: UpdateRoleUseCase,
    private findOneRoleUseCase: FindOneRoleUseCase,
    private findRolesUseCase: FindRolesUseCase,
    private deleteRoleUseCase: DeleteRoleUseCase,
    private readonly roleMapper: RoleMapper,
  ) {}

  @Post()
  @PermissionsMetaData(PermissionsEnum.owners_permissions)
  async create(@Body() dto: CreateRoleVM, @Req() req: Request) {
    const record = await this.roleMapper.toDomain(dto);
    const created = await this.createRoleUseCase.execute(record, req.user);
    return RoleVM.toViewModel(created);
  }

  @Get()
  async findAll(@Query() query: any, @Req() req: Request) {
    return this.findRolesUseCase.execute(query, req.user);
  }

  // @Get(':id')
  // async findOne(@Param('id') id: string, @Req() req: Request) {
  //   return this.findOneRoleUseCase.execute(id, req.user);
  // }

  @Put(':id')
  @PermissionsMetaData(PermissionsEnum.owners_permissions)
  async update(
    @Param('id') id: string,
    @Body() dto: CreateRoleVM,
    @Req() req: Request,
  ) {
    const record = await this.roleMapper.toDomain(dto);
    const updated = await this.UpdateRoleUseCase.execute(id, req.user, record);
    return RoleVM.toViewModel(updated);
  }

  @Delete()
  @PermissionsMetaData(PermissionsEnum.owners_permissions)
  async remove(@Query('ids') ids: string, @Req() req: Request) {
    const idsArray = ids.split(',');
    return this.deleteRoleUseCase.execute(idsArray, req.user);
  }
}
