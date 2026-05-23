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
import { CreateCampTrainingUseCase } from '../application/create-camp-training.usecase';
import { CreateCampUseCase } from '../application/create-camp.usecase';
import { DeleteCampDocumentsUseCase } from '../application/delete-camp-documents-usecase';
import { DeleteCampTrainingUseCase } from '../application/delete-camp-training-usecase';
import { DeleteCampUseCase } from '../application/delete-camp-usercase';
import { FindCampsUseCase } from '../application/find-camps-usecase';
import { FindOneCampUseCase } from '../application/find-one-camp-usecase';
import { UpdateCampTrainingUseCase } from '../application/update-camp-training.usecase';
import { UpdateCampUseCase } from '../application/update-camp.usecase';
import { CampTrainingMapper } from '../infrastructure/camp-training.mapper';
import { CampMapper } from '../infrastructure/camp.mapper';
import { CampTrainingVM } from './campTrainingVM';
import { CampVM } from './campVM';
import { CreateCampTrainingVM } from './createCampTrainingVM';
import { CreateCampVM } from './createCampVM';
@Controller('camp')
export class CampController {
  constructor(
    private readonly createCampUseCase: CreateCampUseCase,
    private readonly deleteCampUseCase: DeleteCampUseCase,
    private readonly findOneCampUseCase: FindOneCampUseCase,
    private readonly findCampsUseCase: FindCampsUseCase,
    private readonly updateCampUseCase: UpdateCampUseCase,
    private readonly deleteCampDocumentsUseCase: DeleteCampDocumentsUseCase,
    private readonly deleteCampTrainingUseCase: DeleteCampTrainingUseCase,
    private readonly createCampTrainingUseCase: CreateCampTrainingUseCase,
    private readonly updateCampTrainingUseCase: UpdateCampTrainingUseCase,
    private campMapper: CampMapper,
    private campTrainingMapper: CampTrainingMapper,
  ) {}

  @Post()
  @UseInterceptors(FilesInterceptor('documents'))
  @PermissionsMetaData(PermissionsEnum.create_camps)
  async create(
    @Body() dto: CreateCampVM,
    @Req() req: Request,
    @UploadedFiles() documents: Express.Multer.File[],
  ) {
    const record = await this.campMapper.toDomain(dto);
    const camp = await this.createCampUseCase.execute(
      record,
      req.user,
      documents,
    );
    return CampVM.toViewModel(camp);
  }

  @Post('training')
  @PermissionsMetaData(PermissionsEnum.create_camps)
  async createTraining(@Body() dto: CreateCampTrainingVM, @Req() req: Request) {
    const record = await this.campTrainingMapper.toDomain(dto);
    const campTraining = await this.createCampTrainingUseCase.execute(
      record,
      req.user,
    );
    return CampTrainingVM.toViewModel(campTraining);
  }

  @Put('training/:id')
  @PermissionsMetaData(PermissionsEnum.edit_camps)
  async updateTraining(
    @Param('id') id: string,
    @Body() dto: CreateCampTrainingVM,
    @Req() req: Request,
  ) {
    const record = await this.campTrainingMapper.toDomain(dto);
    const campTraining = await this.updateCampTrainingUseCase.execute(
      id,
      record,
      req.user,
    );
    return CampTrainingVM.toViewModel(campTraining);
  }

  @Get()
  async findAll(
    @Query()
    query: any,
    @Req() req: Request,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const { data, pageCount } = await this.findCampsUseCase.execute(
      query,
      req.user,
    );
    return { data: data.map(CampVM.toViewModel), pageCount };
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const camp = await this.findOneCampUseCase.execute(id);
    return CampVM.toViewModel(camp);
  }

  @Put(':id')
  @PermissionsMetaData(PermissionsEnum.edit_camps)
  @UseInterceptors(FilesInterceptor('documents'))
  async update(
    @Param('id') id: string,
    @Body() dto: CreateCampVM,
    @Req() req: Request,
    @UploadedFiles() documents: Express.Multer.File[],
  ) {
    const record = await this.campMapper.toDomain(dto);
    const camp = await this.updateCampUseCase.execute(
      id,
      record,
      req.user,
      documents,
    );
    return CampVM.toViewModel(camp);
  }

  @Delete()
  @PermissionsMetaData(PermissionsEnum.delete_camps)
  async remove(@Query('ids') ids: string, @Req() req: Request) {
    const idArray = ids.split(',');
    return await this.deleteCampUseCase.execute(idArray, req.user);
  }

  @Delete('training')
  @PermissionsMetaData(PermissionsEnum.delete_camps)
  async deleteTraining(@Query('ids') ids: string, @Req() req: Request) {
    const idArray = ids.split(',');
    return await this.deleteCampTrainingUseCase.execute(idArray, req.user);
  }
  @Delete(':id/document')
  @PermissionsMetaData(PermissionsEnum.edit_camps, PermissionsEnum.delete_camps)
  async deletePenaltyDocument(
    @Param('id') id: string,
    @Body('documentUrl') documentUrl: string,
    @Req() req: Request,
  ) {
    return await this.deleteCampDocumentsUseCase.execute(
      id,
      req.user,
      documentUrl,
    );
  }
}
