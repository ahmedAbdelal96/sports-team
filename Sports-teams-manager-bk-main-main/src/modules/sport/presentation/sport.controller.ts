import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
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
import { CreateSportUseCase } from '../application/create-sport.usecase';
import { DeleteSportLogoUseCase } from '../application/delete-sport-logo-usecase';
import { DeleteSportsUseCase } from '../application/delete-sports-usercase';
import { FindOneSportUseCase } from '../application/find-one-sport-usecase';
import { FindSportsUseCase } from '../application/find-sports-usecase';
import { UpdateSportUseCase } from '../application/update-sport.usecase';
import { SportMapper } from '../infrastructure/sport.mapper';
import { CreateSportVM } from './createSportVM';
import { SportVM } from './SportVM';

@Controller('sport')
export class SportController {
  constructor(
    private readonly createSportUseCase: CreateSportUseCase,
    private readonly deleteSportsUseCase: DeleteSportsUseCase,
    private readonly findOneSportUseCase: FindOneSportUseCase,
    private readonly findSportsUseCase: FindSportsUseCase,
    private readonly updateSportUseCase: UpdateSportUseCase,
    private readonly deleteSportLogoUseCase: DeleteSportLogoUseCase,
    private sportMapper: SportMapper,
  ) {}

  @Post()
  @UseInterceptors(FileInterceptor('logo', LogoValidationOptions))
  @PermissionsMetaData(PermissionsEnum.owners_permissions)
  async create(
    @Body() dto: CreateSportVM,
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const record = await this.sportMapper.toDomain(dto);
    const sport = await this.createSportUseCase.execute(record, file);
    return SportVM.toViewModel(sport);
  }

  @Get()
  async findAll(
    @Query()
    query: any,
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const { data, pageCount } = await this.findSportsUseCase.execute({
      ...query,
    });
    return { data: data.map(SportVM.toViewModel), pageCount };
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const sport = await this.findOneSportUseCase.execute(id);
    return SportVM.toViewModel(sport);
  }

  @Patch(':id')
  @PermissionsMetaData(PermissionsEnum.owners_permissions)
  @UseInterceptors(FileInterceptor('logo', LogoValidationOptions))
  async update(
    @Param('id') id: string,
    @Body() dto: CreateSportVM,
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const record = await this.sportMapper.toDomain(dto);
    const sport = await this.updateSportUseCase.execute(
      id,
      record,
      req.user,
      file,
    );
    return SportVM.toViewModel(sport);
  }

  @Delete()
  @PermissionsMetaData(PermissionsEnum.owners_permissions)
  async remove(@Query('ids') ids: string, @Req() req: Request) {
    const idArray = ids.split(',');
    return await this.deleteSportsUseCase.execute(idArray, req.user);
  }

  @Delete(':id/logo')
  @PermissionsMetaData(PermissionsEnum.owners_permissions)
  async deleteSportLogo(@Param('id') id: string, @Req() req: Request) {
    return await this.deleteSportLogoUseCase.execute(id, req.user);
  }
}
