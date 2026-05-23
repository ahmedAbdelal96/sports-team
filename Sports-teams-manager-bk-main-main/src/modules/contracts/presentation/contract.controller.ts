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
import { PermissionsMetaData } from 'src/presentation/decorators/permissions.decorator';
import { CreateContractPaymentUseCase } from '../application/create-contract-payment.usecase';
import { CreateContractUseCase } from '../application/create-contract.usecase';
import { DeleteContractDocumentsUseCase } from '../application/delete-contract-documents-usecase';
import { DeleteContractPaymentDocumentsUseCase } from '../application/delete-contract-payment-documents-usecase';
import { DeleteContractPaymentUseCase } from '../application/delete-contract-payment-usecase';
import { DeleteContractUseCase } from '../application/delete-contract-usecase';
import { FindContractsUseCase } from '../application/find-contracts-usecase';
import { FindOneContractUseCase } from '../application/find-one-contract-usecase';
import { UpdateContractPaymentUseCase } from '../application/update-contract-payment.usecase';
import { UpdateContractUseCase } from '../application/update-contract.usecase';
import { ContractPaymentVM } from './contract-payment.view-model';
import { ContractVM } from './contract.view-model';
import {
  CreateContractPaymentVM,
  UpdateContractPaymentVM,
} from './createContractPaymentVM';
import { CreateContractVM, UpdateContractVM } from './createContractVM';

@Controller('contracts')
export class ContractController {
  constructor(
    private readonly createContractUseCase: CreateContractUseCase,
    private readonly updateContractUseCase: UpdateContractUseCase,
    private readonly deleteContractUseCase: DeleteContractUseCase,
    private readonly findContractsUseCase: FindContractsUseCase,
    private readonly findOneContractUseCase: FindOneContractUseCase,
    private readonly deleteContractDocumentsUseCase: DeleteContractDocumentsUseCase,
    private readonly createContractPaymentUseCase: CreateContractPaymentUseCase,
    private readonly updateContractPaymentUseCase: UpdateContractPaymentUseCase,
    private readonly deleteContractPaymentUseCase: DeleteContractPaymentUseCase,
    private readonly deleteContractPaymentDocumentsUseCase: DeleteContractPaymentDocumentsUseCase,
  ) {}

  @Post()
  @PermissionsMetaData(PermissionsEnum.create_contract)
  @UseInterceptors(FilesInterceptor('documents'))
  async createContract(
    @Body() body: CreateContractVM,
    @Req() request: Request,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    const contract = await this.createContractUseCase.execute(
      body,
      request.user,
      files,
    );
    return ContractVM.toViewModel(contract);
  }

  @Put(':id')
  @PermissionsMetaData(PermissionsEnum.edit_contract)
  @UseInterceptors(FilesInterceptor('documents'))
  async updateContract(
    @Param('id') id: string,
    @Body() body: UpdateContractVM,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    const contract = await this.updateContractUseCase.execute(id, body, files);
    return ContractVM.toViewModel(contract);
  }

  @Delete('payments')
  @PermissionsMetaData(PermissionsEnum.delete_contract_payment)
  async removePayments(@Query('ids') ids: string) {
    const idArray = ids.split(',');
    await this.deleteContractPaymentUseCase.execute(idArray);
    return { message: 'Contract payments deleted' };
  }

  @Delete()
  @PermissionsMetaData(PermissionsEnum.delete_contract)
  async remove(@Query('ids') ids: string) {
    const idArray = ids.split(',');
    await this.deleteContractUseCase.execute(idArray);
    return { message: 'Contracts deleted' };
  }

  @Delete(':id')
  @PermissionsMetaData(PermissionsEnum.delete_contract)
  async deleteContract(@Param('id') id: string) {
    await this.deleteContractUseCase.execute([id]);
    return { message: 'Contract deleted' };
  }

  @Get()
  async findAll(@Query() query: any, @Req() request: Request) {
    const { data, pageCount } = await this.findContractsUseCase.execute(
      query,
      request.user,
    );

    return {
      data: data.map((contract) => ContractVM.toViewModel(contract)),
      pageCount,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const contract = await this.findOneContractUseCase.execute(id);
    return ContractVM.toViewModel(contract);
  }

  @Delete(':id/document')
  @PermissionsMetaData(PermissionsEnum.delete_contract)
  async deleteContractDocument(
    @Param('id') id: string,
    @Body('documentUrl') documentUrl: string,
  ) {
    return await this.deleteContractDocumentsUseCase.execute(id, documentUrl);
  }

  // Contract Payment Endpoints
  @Post('payments')
  @PermissionsMetaData(PermissionsEnum.add_contract_payment)
  @UseInterceptors(FilesInterceptor('documents'))
  async createContractPayment(
    @Body() body: CreateContractPaymentVM,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    const payment = await this.createContractPaymentUseCase.execute(
      body,
      files,
    );
    return ContractPaymentVM.toViewModel(payment);
  }

  @Put('payments/:id')
  @PermissionsMetaData(PermissionsEnum.edit_contract_payment)
  @UseInterceptors(FilesInterceptor('documents'))
  async updateContractPayment(
    @Param('id') id: string,
    @Body() body: UpdateContractPaymentVM,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    const payment = await this.updateContractPaymentUseCase.execute(
      id,
      body,
      files,
    );
    return ContractPaymentVM.toViewModel(payment);
  }

  @Delete('payments/:id')
  @PermissionsMetaData(PermissionsEnum.delete_contract_payment)
  async deleteContractPayment(@Param('id') id: string) {
    await this.deleteContractPaymentUseCase.execute([id]);
    return { message: 'Contract payment deleted' };
  }

  @Delete('payments/:id/document')
  @PermissionsMetaData(
    PermissionsEnum.delete_contract_payment,
    PermissionsEnum.edit_contract_payment,
  )
  async deleteContractPaymentDocument(
    @Param('id') id: string,
    @Body('documentUrl') documentUrl: string,
  ) {
    return await this.deleteContractPaymentDocumentsUseCase.execute(
      id,
      documentUrl,
    );
  }
}
