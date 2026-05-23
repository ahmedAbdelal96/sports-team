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
import { CreateTrainingSessionUseCase } from '../application/create-training-session.usecase';
import { DeleteTrainingSessionUseCase } from '../application/delete-training-session-usercase';
import { FindOneTrainingSessionUseCase } from '../application/find-one-training-session-usecase';
import { FindTrainingSessionsUseCase } from '../application/find-training-session-usecase';
import { UpdateTrainingSessionUseCase } from '../application/update-training-session.usecase';
import { TrainingSessionMapper } from '../infrastructure/training-session.mapper';
import { CreateTrainingSessionVM } from './createTrainingSessionVM';
import { TrainingSessionVM } from './TrainingSessionVM';

@Controller('training-session')
export class TrainingSessionController {
  constructor(
    private readonly createTrainingSessionUseCase: CreateTrainingSessionUseCase,
    private readonly deleteTrainingSessionUseCase: DeleteTrainingSessionUseCase,
    private readonly findOneTrainingSessionUseCase: FindOneTrainingSessionUseCase,
    private readonly findTrainingSessionsUseCase: FindTrainingSessionsUseCase,
    private readonly updateTrainingSessionUseCase: UpdateTrainingSessionUseCase,
    private trainingSessionMapper: TrainingSessionMapper,
  ) {}

  @Post()
  @PermissionsMetaData(PermissionsEnum.create_training_sessions)
  async create(@Body() dto: CreateTrainingSessionVM, @Req() req: Request) {
    const record = await this.trainingSessionMapper.toDomain(dto);
    const trainingSession = await this.createTrainingSessionUseCase.execute(
      record,
      req.user,
    );
    return TrainingSessionVM.toViewModel(trainingSession);
  }

  @Get()
  async findAll(@Query() query: any, @Req() req: Request) {
    const { data, pageCount } = await this.findTrainingSessionsUseCase.execute(
      query,
      req.user,
    );
    return { data: data.map(TrainingSessionVM.toViewModel), pageCount };
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const trainingSession =
      await this.findOneTrainingSessionUseCase.execute(id);
    return TrainingSessionVM.toViewModel(trainingSession);
  }

  @Put(':id')
  @PermissionsMetaData(PermissionsEnum.edit_training_sessions)
  async update(
    @Param('id') id: string,
    @Body() dto: CreateTrainingSessionVM,
    @Req() req: Request,
  ) {
    const record = await this.trainingSessionMapper.toDomain(dto);
    const trainingSession = await this.updateTrainingSessionUseCase.execute(
      id,
      record,
      req.user,
    );
    return TrainingSessionVM.toViewModel(trainingSession);
  }

  @Delete()
  @PermissionsMetaData(PermissionsEnum.delete_training_sessions)
  async remove(@Query('ids') ids: string, @Req() req: Request) {
    const idArray = ids.split(',');
    return await this.deleteTrainingSessionUseCase.execute(idArray, req.user);
  }
}
