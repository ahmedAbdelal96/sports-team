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
import { CreateSeasonUseCase } from '../application/create-season.usecase';
import { DeleteSeasonsUseCase } from '../application/delete-seasons-usercase';
import { FindOneSeasonUseCase } from '../application/find-one-season-usecase';
import { FindSeasonsUseCase } from '../application/find-seasons-usecase';
import { UpdateSeasonUseCase } from '../application/update-season.usecase';
import { SeasonMapper } from '../infrastructure/season.mapper';
import { CreateSeasonVM } from './createSeasonVM';
import { SeasonVM } from './SeasonVM';

@Controller('season')
export class SeasonController {
  constructor(
    private readonly createSeasonUseCase: CreateSeasonUseCase,
    private readonly deleteSeasonsUseCase: DeleteSeasonsUseCase,
    private readonly findOneSeasonUseCase: FindOneSeasonUseCase,
    private readonly findSeasonsUseCase: FindSeasonsUseCase,
    private readonly updateSeasonUseCase: UpdateSeasonUseCase,
    private seasonMapper: SeasonMapper,
  ) {}

  @Post()
  @PermissionsMetaData(PermissionsEnum.owners_permissions)
  async create(@Body() dto: CreateSeasonVM, @Req() req: Request) {
    const record = await this.seasonMapper.toDomain(dto);
    const season = await this.createSeasonUseCase.execute(record);
    return SeasonVM.toViewModel(season);
  }

  @Get()
  async findAll(
    @Query()
    query: any,
    @Req() req: Request,
  ) {
    const { data, pageCount } = await this.findSeasonsUseCase.execute({
      ...query,
    });
    return { data: data.map(SeasonVM.toViewModel), pageCount };
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const season = await this.findOneSeasonUseCase.execute(id);
    return SeasonVM.toViewModel(season);
  }

  @Put(':id')
  @PermissionsMetaData(PermissionsEnum.owners_permissions)
  async update(
    @Param('id') id: string,
    @Body() dto: CreateSeasonVM,
    @Req() req: Request,
  ) {
    const record = await this.seasonMapper.toDomain(dto);
    const season = await this.updateSeasonUseCase.execute(id, record, req.user);
    return SeasonVM.toViewModel(season);
  }

  @Delete()
  @PermissionsMetaData(PermissionsEnum.owners_permissions)
  async remove(@Query('ids') ids: string, @Req() req: Request) {
    const idArray = ids.split(',');
    return await this.deleteSeasonsUseCase.execute(idArray, req.user);
  }
}
