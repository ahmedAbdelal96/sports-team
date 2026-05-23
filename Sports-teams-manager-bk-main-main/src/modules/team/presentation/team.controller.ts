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
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Request } from 'express';
import { PermissionsEnum } from 'src/enums/permissions.enum';
import { LogoValidationOptions } from 'src/utils/multer-options';
import { PermissionsMetaData } from '../../../presentation/decorators/permissions.decorator';
import { CreateTeamUseCase } from '../application/create-team.usecase';
import { DeleteTeamLogoUseCase } from '../application/delete-team-logo-usecase';
import { DeleteTeamsUseCase } from '../application/delete-team-usercase';
import { FindOneTeamUseCase } from '../application/find-one-team-usecase';
import { FindTeamsUseCase } from '../application/find-teams-usecase';
import { UpdateTeamUseCase } from '../application/update-team.usecase';
import { TeamMapper } from '../infrastructure/team.mapper';
import { CreateTeamVM } from './createTeamVM';
import { TeamVM } from './TeamVM';
@Controller('team')
export class TeamController {
  constructor(
    private readonly createTeamUseCase: CreateTeamUseCase,
    private readonly deleteTeamsUseCase: DeleteTeamsUseCase,
    private readonly findOneTeamUseCase: FindOneTeamUseCase,
    private readonly findTeamsUseCase: FindTeamsUseCase,
    private readonly updateTeamUseCase: UpdateTeamUseCase,
    private readonly deleteTeamLogoUseCase: DeleteTeamLogoUseCase,
    private teamMapper: TeamMapper,
  ) {}

  @Post()
  @UseInterceptors(FileInterceptor('logo', LogoValidationOptions))
  @PermissionsMetaData(PermissionsEnum.owners_permissions)
  async create(
    @Body() dto: CreateTeamVM,
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const record = await this.teamMapper.toDomain(dto);
    const team = await this.createTeamUseCase.execute(record, file);
    return TeamVM.toViewModel(team);
  }

  @Get()
  async findAll(
    @Query()
    query: any,
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const { data, pageCount } = await this.findTeamsUseCase.execute(
      {
        ...query,
      },
      req.user,
    );
    return { data: data.map(TeamVM.toViewModel), pageCount };
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const team = await this.findOneTeamUseCase.execute(id);
    return TeamVM.toViewModel(team);
  }

  @Put(':id')
  @PermissionsMetaData(PermissionsEnum.owners_permissions)
  @UseInterceptors(FileInterceptor('logo', LogoValidationOptions))
  async update(
    @Param('id') id: string,
    @Body() dto: CreateTeamVM,
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const record = await this.teamMapper.toDomain(dto);
    const team = await this.updateTeamUseCase.execute(
      id,
      record,
      req.user,
      file,
    );
    return TeamVM.toViewModel(team);
  }

  @Delete()
  @PermissionsMetaData(PermissionsEnum.owners_permissions)
  async remove(@Query('ids') ids: string, @Req() req: Request) {
    const idArray = ids.split(',');
    return await this.deleteTeamsUseCase.execute(idArray, req.user);
  }

  @Delete(':id/logo')
  @PermissionsMetaData(PermissionsEnum.owners_permissions)
  async deleteTeamLogo(@Param('id') id: string, @Req() req: Request) {
    return await this.deleteTeamLogoUseCase.execute(id, req.user);
  }
}
