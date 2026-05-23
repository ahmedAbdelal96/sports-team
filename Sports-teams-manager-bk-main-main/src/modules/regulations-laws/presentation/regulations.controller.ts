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
import { CreateRegulationsAndLawsUseCase } from '../application/create-regulation.usecase';
import { DeleteRegulationsAndLawsDocumentsUseCase } from '../application/delete-regulation-documents-usecase';
import { DeleteRegulationsAndLawsUseCase } from '../application/delete-regulation-usercase';
import { FindOneRegulationsAndLawsUseCase } from '../application/find-one-regulation-usecase';
import { FindRegulationsAndLawsUseCase } from '../application/find-regulation-usecase';
import { UpdateRegulationsAndLawsUseCase } from '../application/update-regulation.usecase';
import { RegulationsAndLawsMapper } from '../infrastructure/regulations.mapper';
import { CreateRegulationsAndLawsVM } from './createRegulationsVM';
import { RegulationsAndLawsVM } from './RegulationsVM';

@Controller('regulations-and-laws')
export class RegulationsAndLawsController {
  constructor(
    private readonly createRegulationsAndLawsUseCase: CreateRegulationsAndLawsUseCase,
    private readonly deleteRegulationsAndLawsUseCase: DeleteRegulationsAndLawsUseCase,
    private readonly findOneRegulationsAndLawsUseCase: FindOneRegulationsAndLawsUseCase,
    private readonly findRegulationsAndLawsUseCase: FindRegulationsAndLawsUseCase,
    private readonly updateRegulationsAndLawsUseCase: UpdateRegulationsAndLawsUseCase,
    private readonly deleteRegulationsAndLawsDocumentsUseCase: DeleteRegulationsAndLawsDocumentsUseCase,
    private regulationsAndLawsMapper: RegulationsAndLawsMapper,
  ) {}

  @Post()
  @UseInterceptors(FilesInterceptor('documents'))
  @PermissionsMetaData(PermissionsEnum.create_regulations)
  async create(
    @Body() dto: CreateRegulationsAndLawsVM,
    @Req() req: Request,
    @UploadedFiles() documents: Express.Multer.File[],
  ) {
    const record = await this.regulationsAndLawsMapper.toDomain(dto);
    const regulationsAndLaws =
      await this.createRegulationsAndLawsUseCase.execute(
        record,
        req.user,
        documents,
      );
    return RegulationsAndLawsVM.toViewModel(regulationsAndLaws);
  }

  @Get()
  async findAll(
    @Query()
    query: any,
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const { data, pageCount } =
      await this.findRegulationsAndLawsUseCase.execute(query, req.user);
    return { data: data.map(RegulationsAndLawsVM.toViewModel), pageCount };
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const regulationsAndLaws =
      await this.findOneRegulationsAndLawsUseCase.execute(id);
    return RegulationsAndLawsVM.toViewModel(regulationsAndLaws);
  }

  @Put(':id')
  @PermissionsMetaData(PermissionsEnum.edit_regulations)
  @UseInterceptors(FilesInterceptor('documents'))
  async update(
    @Param('id') id: string,
    @Body() dto: CreateRegulationsAndLawsVM,
    @Req() req: Request,
    @UploadedFiles() documents: Express.Multer.File[],
  ) {
    const record = await this.regulationsAndLawsMapper.toDomain(dto);
    const regulationsAndLaws =
      await this.updateRegulationsAndLawsUseCase.execute(
        id,
        record,
        req.user,
        documents,
      );
    return RegulationsAndLawsVM.toViewModel(regulationsAndLaws);
  }

  @Delete()
  @PermissionsMetaData(PermissionsEnum.delete_regulations)
  async remove(@Query('ids') ids: string, @Req() req: Request) {
    const idArray = ids.split(',');
    return await this.deleteRegulationsAndLawsUseCase.execute(
      idArray,
      req.user,
    );
  }

  @Delete(':id/document')
  @PermissionsMetaData(
    PermissionsEnum.edit_regulations,
    PermissionsEnum.delete_regulations,
  )
  async deletePenaltyDocument(
    @Param('id') id: string,
    @Body('documentUrl') documentUrl: string,
    @Req() req: Request,
  ) {
    return await this.deleteRegulationsAndLawsDocumentsUseCase.execute(
      id,
      req.user,
      documentUrl,
    );
  }
}
