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
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { Request } from 'express';
import { PermissionsEnum } from 'src/enums/permissions.enum';
import { PermissionsMetaData } from '../../../presentation/decorators/permissions.decorator';
import { CreateHallUseCase } from '../application/create-hall.usecase';
import { DeleteHallFileUseCase } from '../application/delete-hall-files-usecase';
import { DeleteHallsUseCase } from '../application/delete-halls-usercase';
import { FindHallsUseCase } from '../application/find-halls-usecase';
import { FindOneHallUseCase } from '../application/find-one-hall-usecase';
import { UpdateHallUseCase } from '../application/update-hall.usecase';
import { HallMapper } from '../infrastructure/hall.mapper';
import { CreateHallVM } from './createHallVM';
import { HallVM } from './HallVM';

@Controller('hall')
export class HallController {
  constructor(
    private readonly createHallUseCase: CreateHallUseCase,
    private readonly deleteHallsUseCase: DeleteHallsUseCase,
    private readonly findOneHallUseCase: FindOneHallUseCase,
    private readonly findHallsUseCase: FindHallsUseCase,
    private readonly updateHallUseCase: UpdateHallUseCase,
    private readonly deleteHallFileUseCase: DeleteHallFileUseCase,
    private hallMapper: HallMapper,
  ) {}

  @Post()
  @UseInterceptors(FilesInterceptor('images'))
  @PermissionsMetaData(PermissionsEnum.create_halls)
  async create(
    @Body() dto: CreateHallVM,
    @Req() req: Request,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    const record = await this.hallMapper.toDomain(dto);
    const hall = await this.createHallUseCase.execute(record, files);
    return HallVM.toViewModel(hall);
  }

  @Get()
  async findAll(
    @Query()
    query: any,
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const { data, pageCount } = await this.findHallsUseCase.execute(
      query,
      req.user,
    );
    return { data: data.map(HallVM.toViewModel), pageCount };
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const hall = await this.findOneHallUseCase.execute(id);
    return HallVM.toViewModel(hall);
  }

  @Put(':id')
  @PermissionsMetaData(PermissionsEnum.edit_halls)
  @UseInterceptors(FilesInterceptor('images'))
  async update(
    @Param('id') id: string,
    @Body() dto: CreateHallVM,
    @Req() req: Request,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    const record = await this.hallMapper.toDomain(dto);
    const hall = await this.updateHallUseCase.execute(
      id,
      record,
      req.user,
      files,
    );
    return HallVM.toViewModel(hall);
  }

  @Delete()
  @PermissionsMetaData(PermissionsEnum.delete_halls)
  async remove(@Query('ids') ids: string, @Req() req: Request) {
    const idArray = ids.split(',');
    return await this.deleteHallsUseCase.execute(idArray, req.user);
  }

  @Delete(':id/image')
  @PermissionsMetaData(PermissionsEnum.edit_halls, PermissionsEnum.delete_halls)
  async deleteHallImage(
    @Param('id') id: string,
    @Body('imageUrl') imageUrl: string,
    @Req() req: Request,
  ) {
    return await this.deleteHallFileUseCase.execute(id, req.user, imageUrl);
  }
}
