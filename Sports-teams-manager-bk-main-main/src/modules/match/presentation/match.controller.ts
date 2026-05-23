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
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { Request } from 'express';
import { PermissionsEnum } from 'src/enums/permissions.enum';
import { PermissionsMetaData } from '../../../presentation/decorators/permissions.decorator';
import { CreateMatchUseCase } from '../application/create-match.usecase';
import { DeleteMatchDocumentsUseCase } from '../application/delete-match-documents-usecase';
import { DeleteMatchUseCase } from '../application/delete-match-usercase';
import { FindMatchesUseCase } from '../application/find-match-usecase';
import { FindOneMatchUseCase } from '../application/find-one-match-usecase';
import { UpdateMatchUseCase } from '../application/update-match.usecase';
import { MatchMapper } from '../infrastructure/match.mapper';
import { CreateMatchVM } from './createMatchVM';
import { MatchVM } from './MatchVM';

@Controller('match')
export class MatchController {
  constructor(
    private readonly createMatchUseCase: CreateMatchUseCase,
    private readonly deleteMatchUseCase: DeleteMatchUseCase,
    private readonly findOneMatchUseCase: FindOneMatchUseCase,
    private readonly findMatchesUseCase: FindMatchesUseCase,
    private readonly updateMatchUseCase: UpdateMatchUseCase,
    private readonly deleteMatchDocumentsUseCase: DeleteMatchDocumentsUseCase,
    private matchMapper: MatchMapper,
  ) {}

  @Post()
  @UseInterceptors(FilesInterceptor('documents'))
  @PermissionsMetaData(PermissionsEnum.create_matches)
  async create(
    @Body() dto: CreateMatchVM,
    @Req() req: Request,
    @UploadedFiles() documents: Express.Multer.File[],
  ) {
    const record = await this.matchMapper.toDomain(dto);
    const match = await this.createMatchUseCase.execute(
      record,
      req.user,
      documents,
    );
    return MatchVM.toViewModel(match);
  }

  @Get()
  async findAll(@Query() query: any, @Req() req: Request) {
    const { data, pageCount, winCount, loseCount, drawCount, totalCount } =
      await this.findMatchesUseCase.execute(query, req.user);
    return {
      data: data.map(MatchVM.toViewModel),
      pageCount,
      winCount,
      loseCount,
      drawCount,
      totalCount,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const match = await this.findOneMatchUseCase.execute(id);
    return MatchVM.toViewModel(match);
  }

  @Put(':id')
  @UseInterceptors(FilesInterceptor('documents'))
  @PermissionsMetaData(PermissionsEnum.edit_matches)
  async update(
    @Param('id') id: string,
    @Body() dto: CreateMatchVM,
    @Req() req: Request,
    @UploadedFiles() documents: Express.Multer.File[],
  ) {
    const record = await this.matchMapper.toDomain(dto);
    const match = await this.updateMatchUseCase.execute(
      id,
      record,
      req.user,
      documents,
    );
    return MatchVM.toViewModel(match);
  }

  @Delete()
  @PermissionsMetaData(PermissionsEnum.delete_matches)
  async remove(@Query('ids') ids: string, @Req() req: Request) {
    const idArray = ids.split(',');
    return await this.deleteMatchUseCase.execute(idArray, req.user);
  }

  @Delete(':id/document')
  @PermissionsMetaData(
    PermissionsEnum.edit_matches,
    PermissionsEnum.delete_matches,
  )
  async deleteMatchDocument(
    @Param('id') id: string,
    @Body('documentUrl') documentUrl: string,
    @Req() req: Request,
  ) {
    return await this.deleteMatchDocumentsUseCase.execute(
      id,
      req.user,
      documentUrl,
    );
  }
}
