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
import { CreatePenaltyUseCase } from '../application/create-penalty.usecase';
import { DeletePenaltyDocumentsUseCase } from '../application/delete-penalty-documents-usecase';
import { DeletePenaltyUseCase } from '../application/delete-penalty-usercase';
import { FindOnePenaltyUseCase } from '../application/find-one-penalty-usecase';
import { FindPenaltiesByUserIdUseCase } from '../application/find-penalties-by-user-id.usecase';
import { FindPenaltiesUseCase } from '../application/find-penalties-usecase';
import { UpdatePenaltyUseCase } from '../application/update-penalty.usecase';
import { PenaltyMapper } from '../infrastructure/penalty.mapper';
import { CreatePenaltyVM } from './createPenaltyVM';
import { PenaltyVM } from './PenaltyVM';

@Controller('penalty')
export class PenaltyController {
  constructor(
    private readonly createPenaltyUseCase: CreatePenaltyUseCase,
    private readonly deletePenaltyUseCase: DeletePenaltyUseCase,
    private readonly findOnePenaltyUseCase: FindOnePenaltyUseCase,
    private readonly findPenaltiesUseCase: FindPenaltiesUseCase,
    private readonly findPenaltiesByUserIdUseCase: FindPenaltiesByUserIdUseCase,
    private readonly updatePenaltyUseCase: UpdatePenaltyUseCase,
    private readonly deletePenaltyDocumentsUseCase: DeletePenaltyDocumentsUseCase,
    private penaltyMapper: PenaltyMapper,
  ) {}

  @Post()
  @UseInterceptors(FilesInterceptor('documents'))
  @PermissionsMetaData(PermissionsEnum.create_penalties)
  async create(
    @Body() dto: CreatePenaltyVM,
    @Req() req: Request,
    @UploadedFiles() documents: Express.Multer.File[],
  ) {
    const record = await this.penaltyMapper.toDomain(dto);
    const penalty = await this.createPenaltyUseCase.execute(
      record,
      req.user,
      documents,
    );
    return PenaltyVM.toViewModel(penalty);
  }

  @Get()
  async findAll(
    @Query()
    query: any,
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const { data, pageCount, suspensions, warnings, fines } =
      await this.findPenaltiesUseCase.execute(query, req.user);
    return {
      data: data.map(PenaltyVM.toViewModel),
      pageCount,
      suspensions,
      warnings,
      fines,
    };
  }

  @Get('user/:userId')
  async findByUserId(
    @Param('userId') userId: string,
    @Query() query: any,
    @Req() req: Request,
  ) {
    const penalties = await this.findPenaltiesByUserIdUseCase.execute(userId);
    return {
      data: penalties.map(PenaltyVM.toViewModel),
      pageCount: penalties.length,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request) {
    if (!id || id === 'undefined' || id === 'null') {
      return null;
    }
    const penalty = await this.findOnePenaltyUseCase.execute(id);
    return PenaltyVM.toViewModel(penalty);
  }

  @Put(':id')
  @PermissionsMetaData(PermissionsEnum.edit_penalties)
  @UseInterceptors(FilesInterceptor('documents'))
  async update(
    @Param('id') id: string,
    @Body() dto: CreatePenaltyVM,
    @Req() req: Request,
    @UploadedFiles() documents: Express.Multer.File[],
  ) {
    const record = await this.penaltyMapper.toDomain(dto);
    const penalty = await this.updatePenaltyUseCase.execute(
      id,
      record,
      req.user,
      documents,
    );
    return PenaltyVM.toViewModel(penalty);
  }

  @Delete()
  @PermissionsMetaData(PermissionsEnum.delete_penalties)
  async remove(@Query('ids') ids: string, @Req() req: Request) {
    const idArray = ids.split(',');
    return await this.deletePenaltyUseCase.execute(idArray, req.user);
  }

  @Delete(':id/document')
  @PermissionsMetaData(
    PermissionsEnum.edit_penalties,
    PermissionsEnum.delete_penalties,
  )
  async deletePenaltyDocument(
    @Param('id') id: string,
    @Body('documentUrl') documentUrl: string,
    @Req() req: Request,
  ) {
    return await this.deletePenaltyDocumentsUseCase.execute(
      id,
      req.user,
      documentUrl,
    );
  }
}
