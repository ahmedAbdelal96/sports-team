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
import { CreateTimeTableUseCase } from '../application/create-time-table.usecase';
import { DeleteTimeTableDocumentsUseCase } from '../application/delete-time-table-documents-usecase';
import { DeleteTimeTableUseCase } from '../application/delete-time-table-usercase';
import { FindOneTimeTableUseCase } from '../application/find-one-time-table-usecase';
import { FindTimeTablesUseCase } from '../application/find-time-table-usecase';
import { UpdateTimeTableUseCase } from '../application/update-time-table.usecase';
import { TimeTableMapper } from '../infrastructure/time-table.mapper';
import { CreateTimeTableVM } from './createTimeTableVM';
import { TimeTableVM } from './TimeTableVM';

@Controller('time-table')
export class TimeTableController {
  constructor(
    private readonly createTimeTableUseCase: CreateTimeTableUseCase,
    private readonly deleteTimeTableUseCase: DeleteTimeTableUseCase,
    private readonly findOneTimeTableUseCase: FindOneTimeTableUseCase,
    private readonly findTimeTablesUseCase: FindTimeTablesUseCase,
    private readonly updateTimeTableUseCase: UpdateTimeTableUseCase,
    private readonly deleteTimeTableDocumentsUseCase: DeleteTimeTableDocumentsUseCase,
    private timeTableMapper: TimeTableMapper,
  ) {}

  @Post()
  @UseInterceptors(FilesInterceptor('documents'))
  @PermissionsMetaData(PermissionsEnum.create_time_table)
  async create(
    @Body() dto: CreateTimeTableVM,
    @Req() req: Request,
    @UploadedFiles() documents: Express.Multer.File[],
  ) {
    const record = await this.timeTableMapper.toDomain(dto);
    const timeTable = await this.createTimeTableUseCase.execute(
      record,
      req.user,
      documents,
    );
    return TimeTableVM.toViewModel(timeTable);
  }

  @Get()
  async findAll(
    @Query()
    query: any,
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const { data, pageCount } = await this.findTimeTablesUseCase.execute(
      query,
      req.user,
    );
    return { data: data.map(TimeTableVM.toViewModel), pageCount };
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const timeTable = await this.findOneTimeTableUseCase.execute(id);
    return TimeTableVM.toViewModel(timeTable);
  }

  @Put(':id')
  @PermissionsMetaData(PermissionsEnum.edit_time_table)
  @UseInterceptors(FilesInterceptor('documents'))
  async update(
    @Param('id') id: string,
    @Body() dto: CreateTimeTableVM,
    @Req() req: Request,
    @UploadedFiles() documents: Express.Multer.File[],
  ) {
    const record = await this.timeTableMapper.toDomain(dto);
    const timeTable = await this.updateTimeTableUseCase.execute(
      id,
      record,
      req.user,
      documents,
    );
    return TimeTableVM.toViewModel(timeTable);
  }

  @Delete()
  @PermissionsMetaData(PermissionsEnum.delete_time_table)
  async remove(@Query('ids') ids: string, @Req() req: Request) {
    const idArray = ids.split(',');
    return await this.deleteTimeTableUseCase.execute(idArray, req.user);
  }

  @Delete(':id/document')
  @PermissionsMetaData(
    PermissionsEnum.edit_time_table,
    PermissionsEnum.delete_time_table,
  )
  async deletePenaltyDocument(
    @Param('id') id: string,
    @Body('documentUrl') documentUrl: string,
    @Req() req: Request,
  ) {
    return await this.deleteTimeTableDocumentsUseCase.execute(
      id,
      req.user,
      documentUrl,
    );
  }
}
