import { Controller, Get, Req } from '@nestjs/common';
import { Request } from 'express';
import { FindPermissionsUseCase } from 'src/modules/roles & permissions/permissions/application/get-permissions.usecase';

@Controller('permissions')
export class PermissionsController {
  constructor(
    private readonly findPermissionsUseCase: FindPermissionsUseCase,
  ) {}

  @Get()
  async findAll(@Req() req: Request) {
    return await this.findPermissionsUseCase.execute(req.user);
  }
}
