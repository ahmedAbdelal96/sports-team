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
import { CreateClubUseCase } from '../application/create-club.usecase';
import { DeleteClubLogoUseCase } from '../application/delete-club-logo-usecase';
import { DeleteClubsUseCase } from '../application/delete-clubs-usercase';
import { FindClubsUseCase } from '../application/find-clubs-usecase';
import { FindOneClubUseCase } from '../application/find-one-club-usecase';
import { UpdateClubUseCase } from '../application/update-club.usecase';
import { ClubMapper } from '../infrastructure/club.mapper';
import { ClubVM } from './ClubVM';
import { CreateClubVM, UpdateClubVM } from './createClubVM';

@Controller('club')
export class ClubController {
  constructor(
    private readonly createClubUseCase: CreateClubUseCase,
    private readonly deleteClubsUseCase: DeleteClubsUseCase,
    private readonly findOneClubUseCase: FindOneClubUseCase,
    private readonly findClubsUseCase: FindClubsUseCase,
    private readonly updateClubUseCase: UpdateClubUseCase,
    private readonly deleteClubLogoUseCase: DeleteClubLogoUseCase,
    private clubMapper: ClubMapper,
  ) {}

  @Post()
  @UseInterceptors(FileInterceptor('logo', LogoValidationOptions))
  @PermissionsMetaData(PermissionsEnum.owners_permissions)
  async create(
    @Body() dto: CreateClubVM,
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const record = await this.clubMapper.toDomain(dto);
    const club = await this.createClubUseCase.execute(record, file);
    return ClubVM.toViewModel(club);
  }

  @Get()
  async findAll(
    @Query()
    query: any,
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const { data, pageCount } = await this.findClubsUseCase.execute({
      ...query,
    });
    return { data: data.map(ClubVM.toViewModel), pageCount };
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const club = await this.findOneClubUseCase.execute(id);
    return ClubVM.toViewModel(club);
  }

  @Patch(':id')
  @PermissionsMetaData(PermissionsEnum.owners_permissions)
  @UseInterceptors(FileInterceptor('logo', LogoValidationOptions))
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateClubVM,
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const record = await this.clubMapper.toDomain(dto);
    const club = await this.updateClubUseCase.execute(
      id,
      record,
      req.user,
      file,
    );
    return ClubVM.toViewModel(club);
  }

  @Delete()
  @PermissionsMetaData(PermissionsEnum.owners_permissions)
  async remove(@Query('ids') ids: string, @Req() req: Request) {
    const idArray = ids.split(',');
    return await this.deleteClubsUseCase.execute(idArray, req.user);
  }

  @Delete(':id/logo')
  @PermissionsMetaData(PermissionsEnum.owners_permissions)
  async deleteClubLogo(@Param('id') id: string, @Req() req: Request) {
    return await this.deleteClubLogoUseCase.execute(id, req.user);
  }
}
