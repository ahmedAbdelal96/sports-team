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
import { CreateCertificateUseCase } from '../application/create-certificate.usecase';
import { DeleteCertificateDocumentsUseCase } from '../application/delete-certificate-documents-usecase';
import { DeleteCertificateUseCase } from '../application/delete-certificate-usecase';
import { FindCertificatesUseCase } from '../application/find-certificates-usecase';
import { FindOneCertificateUseCase } from '../application/find-one-certificate-usecase';
import { UpdateCertificateUseCase } from '../application/update-certificate.usecase';
import { CertificateMapper } from '../infrastructure/certificate.mapper';
import { CertificateVM } from './CertificateVM';
import { CreateCertificateVM } from './createCertificateVM';

@Controller('certificates')
export class CertificateController {
  constructor(
    private readonly createCertificateUseCase: CreateCertificateUseCase,
    private readonly deleteCertificateUseCase: DeleteCertificateUseCase,
    private readonly findOneCertificateUseCase: FindOneCertificateUseCase,
    private readonly findCertificatesUseCase: FindCertificatesUseCase,
    private readonly updateCertificateUseCase: UpdateCertificateUseCase,
    private readonly deleteCertificateDocumentsUseCase: DeleteCertificateDocumentsUseCase,
    private certificateMapper: CertificateMapper,
  ) {}

  @Post()
  @UseInterceptors(FilesInterceptor('documents'))
  @PermissionsMetaData(PermissionsEnum.create_certificate)
  async create(
    @Body() dto: CreateCertificateVM,
    @Req() req: Request,
    @UploadedFiles() documents: Express.Multer.File[],
  ) {
    const record = await this.certificateMapper.toDomain(dto);
    const certificate = await this.createCertificateUseCase.execute(
      record,
      req.user,
      documents,
    );
    return CertificateVM.toViewModel(certificate);
  }

  @Get()
  async findAll(@Query() query: any, @Req() req: Request) {
    const { data, pageCount } = await this.findCertificatesUseCase.execute(
      query,
      req.user,
    );
    return { data: data.map(CertificateVM.toViewModel), pageCount };
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const certificate = await this.findOneCertificateUseCase.execute(id);
    return CertificateVM.toViewModel(certificate);
  }

  @Put(':id')
  @PermissionsMetaData(PermissionsEnum.edit_certificate)
  @UseInterceptors(FilesInterceptor('documents'))
  async update(
    @Param('id') id: string,
    @Body() dto: CreateCertificateVM,
    @Req() req: Request,
    @UploadedFiles() documents: Express.Multer.File[],
  ) {
    const record = await this.certificateMapper.toDomain(dto);
    const certificate = await this.updateCertificateUseCase.execute(
      id,
      record,
      req.user,
      documents,
    );
    return CertificateVM.toViewModel(certificate);
  }

  @Delete()
  @PermissionsMetaData(PermissionsEnum.delete_certificate)
  async remove(@Query('ids') ids: string, @Req() req: Request) {
    const idArray = ids.split(',');
    return await this.deleteCertificateUseCase.execute(idArray, req.user);
  }

  @Delete(':id/document')
  @PermissionsMetaData(
    PermissionsEnum.edit_certificate,
    PermissionsEnum.delete_certificate,
  )
  async deleteCertificateDocument(
    @Param('id') id: string,
    @Body('documentUrl') documentUrl: string,
    @Req() req: Request,
  ) {
    console.log(documentUrl);
    console.log(id);
    return await this.deleteCertificateDocumentsUseCase.execute(
      id,
      req.user,
      documentUrl,
    );
  }
}
