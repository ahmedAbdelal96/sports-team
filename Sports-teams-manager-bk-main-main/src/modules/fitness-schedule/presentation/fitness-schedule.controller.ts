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
import { CreateFitnessScheduleUseCase } from '../application/create-fitness-schedule.usecase';
import { DeleteFitnessScheduleDocumentsUseCase } from '../application/delete-fitness-schedule-documents-usecase';
import { DeleteFitnessScheduleUseCase } from '../application/delete-fitness-schedule-usecase';
import { FindFitnessSchedulesByUserIdUseCase } from '../application/find-fitness-schedules-by-user-id.usecase';
import { FindFitnessSchedulesUseCase } from '../application/find-fitness-schedules-usecase';
import { FindOneFitnessScheduleUseCase } from '../application/find-one-fitness-schedule-usecase';
import { UpdateFitnessScheduleUseCase } from '../application/update-fitness-schedule.usecase';
import { FitnessScheduleMapper } from '../infrastructure/fitness-schedule.mapper';
import { CreateFitnessScheduleVM } from './createFitnessScheduleVM';
import { FitnessScheduleVM } from './FitnessScheduleVM';

@Controller('fitness-schedule')
export class FitnessScheduleController {
  constructor(
    private readonly createFitnessScheduleUseCase: CreateFitnessScheduleUseCase,
    private readonly deleteFitnessScheduleUseCase: DeleteFitnessScheduleUseCase,
    private readonly findOneFitnessScheduleUseCase: FindOneFitnessScheduleUseCase,
    private readonly findFitnessSchedulesUseCase: FindFitnessSchedulesUseCase,
    private readonly findFitnessSchedulesByUserIdUseCase: FindFitnessSchedulesByUserIdUseCase,
    private readonly updateFitnessScheduleUseCase: UpdateFitnessScheduleUseCase,
    private readonly deleteFitnessScheduleDocumentsUseCase: DeleteFitnessScheduleDocumentsUseCase,
    private fitnessScheduleMapper: FitnessScheduleMapper,
  ) {}

  @Post()
  @UseInterceptors(FilesInterceptor('documents'))
  @PermissionsMetaData(PermissionsEnum.create_fitness_schedule)
  async create(
    @Body() dto: CreateFitnessScheduleVM,
    @Req() req: Request,
    @UploadedFiles() documents: Express.Multer.File[],
  ) {
    const record = await this.fitnessScheduleMapper.toDomain(dto);
    const fitnessSchedule = await this.createFitnessScheduleUseCase.execute(
      record,
      req.user,
      documents,
    );
    return FitnessScheduleVM.toViewModel(fitnessSchedule);
  }

  @Get()
  async findAll(
    @Query()
    query: any,
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const {
      data,
      pageCount,
      activeSchedules,
      completedSchedules,
      upcomingSchedules,
      uniqueUsers,
    } = await this.findFitnessSchedulesUseCase.execute(query, req.user);
    return {
      data: data.map(FitnessScheduleVM.toViewModel),
      pageCount,
      activeSchedules,
      completedSchedules,
      upcomingSchedules,
      uniqueUsers,
    };
  }

  @Get('user/:userId')
  async findByUserId(@Param('userId') userId: string, @Req() req: Request) {
    const fitnessSchedules =
      await this.findFitnessSchedulesByUserIdUseCase.execute(userId);
    return {
      data: fitnessSchedules.map(FitnessScheduleVM.toViewModel),
      pageCount: fitnessSchedules.length,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const fitnessSchedule =
      await this.findOneFitnessScheduleUseCase.execute(id);
    return FitnessScheduleVM.toViewModel(fitnessSchedule);
  }

  @Put(':id')
  @PermissionsMetaData(PermissionsEnum.edit_fitness_schedule)
  @UseInterceptors(FilesInterceptor('documents'))
  async update(
    @Param('id') id: string,
    @Body() dto: CreateFitnessScheduleVM,
    @Req() req: Request,
    @UploadedFiles() documents: Express.Multer.File[],
  ) {
    const record = await this.fitnessScheduleMapper.toDomain(dto);
    const fitnessSchedule = await this.updateFitnessScheduleUseCase.execute(
      id,
      record,
      req.user,
      documents,
    );
    return FitnessScheduleVM.toViewModel(fitnessSchedule);
  }

  @Delete()
  @PermissionsMetaData(PermissionsEnum.delete_fitness_schedule)
  async remove(@Query('ids') ids: string, @Req() req: Request) {
    const idArray = ids.split(',');
    return await this.deleteFitnessScheduleUseCase.execute(idArray, req.user);
  }

  @Delete(':id/document')
  @PermissionsMetaData(
    PermissionsEnum.edit_fitness_schedule,
    PermissionsEnum.delete_fitness_schedule,
  )
  async deleteFitnessScheduleDocument(
    @Param('id') id: string,
    @Body('documentUrl') documentUrl: string,
    @Req() req: Request,
  ) {
    return await this.deleteFitnessScheduleDocumentsUseCase.execute(
      id,
      req.user,
      documentUrl,
    );
  }
}
