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
import { CreateInjuryUseCase } from '../application/create-injury.usecase';
import { DeleteInjuryDocumentsUseCase } from '../application/delete-injury-documents-usecase';
import { DeleteInjuryUseCase } from '../application/delete-injury-usercase';
import { FindInjuriesByUserIdUseCase } from '../application/find-injuries-by-user-id.usecase';
import { FindInjuriesUseCase } from '../application/find-injuries-usecase';
import { FindOneInjuryUseCase } from '../application/find-one-injury-usecase';
import { UpdateInjuryUseCase } from '../application/update-injury.usecase';
import { InjuryMapper } from '../infrastructure/injury.mapper';
import { CreateInjuryVM } from './createInjuryVM';
import { InjuryVM } from './InjuryVM';

@Controller('injury')
export class InjuryController {
  constructor(
    private readonly createInjuryUseCase: CreateInjuryUseCase,
    private readonly deleteInjuryUseCase: DeleteInjuryUseCase,
    private readonly findOneInjuryUseCase: FindOneInjuryUseCase,
    private readonly findInjuriesUseCase: FindInjuriesUseCase,
    private readonly findInjuriesByUserIdUseCase: FindInjuriesByUserIdUseCase,
    private readonly updateInjuryUseCase: UpdateInjuryUseCase,
    private readonly deleteInjuryDocumentsUseCase: DeleteInjuryDocumentsUseCase,
    private injuryMapper: InjuryMapper,
  ) {}

  @Post()
  @UseInterceptors(FilesInterceptor('documents'))
  @PermissionsMetaData(PermissionsEnum.create_injuries)
  async create(
    @Body() dto: CreateInjuryVM,
    @Req() req: Request,
    @UploadedFiles() documents: Express.Multer.File[],
  ) {
    const record = await this.injuryMapper.toDomain(dto);
    const injury = await this.createInjuryUseCase.execute(
      record,
      req.user,
      documents,
    );
    return InjuryVM.toViewModel(injury);
  }

  @Get()
  async findAll(
    @Query()
    query: any,
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const { data, pageCount, minor, moderate, severe } =
      await this.findInjuriesUseCase.execute(query, req.user);
    return {
      data: data.map(InjuryVM.toViewModel),
      pageCount,
      minor,
      moderate,
      severe,
    };
  }

  @Get('user/:userId')
  async findByUserId(@Param('userId') userId: string) {
    const injuries = await this.findInjuriesByUserIdUseCase.execute(userId);
    return {
      data: injuries.map(InjuryVM.toViewModel),
      pageCount: injuries.length,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const injury = await this.findOneInjuryUseCase.execute(id);
    return InjuryVM.toViewModel(injury);
  }

  @Put(':id')
  @PermissionsMetaData(PermissionsEnum.edit_injuries)
  @UseInterceptors(FilesInterceptor('documents'))
  async update(
    @Param('id') id: string,
    @Body() dto: CreateInjuryVM,
    @Req() req: Request,
    @UploadedFiles() documents: Express.Multer.File[],
  ) {
    const record = await this.injuryMapper.toDomain(dto);
    const injury = await this.updateInjuryUseCase.execute(
      id,
      record,
      req.user,
      documents,
    );
    return InjuryVM.toViewModel(injury);
  }

  @Delete()
  @PermissionsMetaData(PermissionsEnum.delete_injuries)
  async remove(@Query('ids') ids: string, @Req() req: Request) {
    const idArray = ids.split(',');
    return await this.deleteInjuryUseCase.execute(idArray, req.user);
  }

  @Delete(':id/document')
  @PermissionsMetaData(
    PermissionsEnum.edit_injuries,
    PermissionsEnum.delete_injuries,
  )
  async deletePenaltyDocument(
    @Param('id') id: string,
    @Body('documentUrl') documentUrl: string,
    @Req() req: Request,
  ) {
    return await this.deleteInjuryDocumentsUseCase.execute(
      id,
      req.user,
      documentUrl,
    );
  }
}
