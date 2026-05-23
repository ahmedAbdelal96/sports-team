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
import { PermissionsMetaData } from '../../../presentation/decorators/permissions.decorator';
import { CreateLeagueUseCase } from '../application/create-league.usecase';
import { DeleteLeagueUseCase } from '../application/delete-league-usercase';
import { FindLeaguesUseCase } from '../application/find-leagues-usecase';
import { FindOneLeagueUseCase } from '../application/find-one-league-usecase';
import { UpdateLeagueUseCase } from '../application/update-league.usecase';
import { LeagueMapper } from '../infrastructure/league.mapper';
import { CreateLeagueVM } from './createLeagueVM';
import { LeagueVM } from './LeagueVM';

@Controller('league')
export class LeagueController {
  constructor(
    private readonly createLeagueUseCase: CreateLeagueUseCase,
    private readonly deleteLeagueUseCase: DeleteLeagueUseCase,
    private readonly findOneLeagueUseCase: FindOneLeagueUseCase,
    private readonly findLeaguesUseCase: FindLeaguesUseCase,
    private readonly updateLeagueUseCase: UpdateLeagueUseCase,
    private leagueMapper: LeagueMapper,
  ) {}

  @Post()
  @PermissionsMetaData(PermissionsEnum.create_leagues)
  async create(@Body() dto: CreateLeagueVM, @Req() req: Request) {
    const record = await this.leagueMapper.toDomain(dto);
    const league = await this.createLeagueUseCase.execute(record, req.user);
    return LeagueVM.toViewModel(league);
  }

  @Get()
  async findAll(@Query() query: any, @Req() req: Request) {
    const { data, pageCount, localCount, globalCount } =
      await this.findLeaguesUseCase.execute(query, req.user);
    return {
      data: data.map(LeagueVM.toViewModel),
      pageCount,
      localCount,
      globalCount,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const league = await this.findOneLeagueUseCase.execute(id);
    return LeagueVM.toViewModel(league);
  }

  @Put(':id')
  @PermissionsMetaData(PermissionsEnum.edit_leagues)
  async update(
    @Param('id') id: string,
    @Body() dto: CreateLeagueVM,
    @Req() req: Request,
  ) {
    const record = await this.leagueMapper.toDomain(dto);
    const league = await this.updateLeagueUseCase.execute(id, record, req.user);
    return LeagueVM.toViewModel(league);
  }

  @Delete()
  @PermissionsMetaData(PermissionsEnum.delete_leagues)
  async remove(@Query('ids') ids: string, @Req() req: Request) {
    const idArray = ids.split(',');
    return await this.deleteLeagueUseCase.execute(idArray, req.user);
  }
}
