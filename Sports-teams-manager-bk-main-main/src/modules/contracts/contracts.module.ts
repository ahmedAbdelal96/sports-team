import { Module } from '@nestjs/common';
import { NotificationModule } from '../notification/notification.module';
import { SeasonModule } from '../season/season.module';
import { StorageModule } from '../storage/storage.module';
import { UserModule } from '../user/user.module';
import { CreateContractPaymentUseCase } from './application/create-contract-payment.usecase';
import { CreateContractUseCase } from './application/create-contract.usecase';
import { DeleteContractDocumentsUseCase } from './application/delete-contract-documents-usecase';
import { DeleteContractPaymentDocumentsUseCase } from './application/delete-contract-payment-documents-usecase';
import { DeleteContractPaymentUseCase } from './application/delete-contract-payment-usecase';
import { DeleteContractUseCase } from './application/delete-contract-usecase';
import { FindContractsUseCase } from './application/find-contracts-usecase';
import { FindOneContractUseCase } from './application/find-one-contract-usecase';
import { UpdateContractPaymentUseCase } from './application/update-contract-payment.usecase';
import { UpdateContractUseCase } from './application/update-contract.usecase';
import { CONTRACT_REPOSITORY } from './domain/contract.repository.interface';
import { ContractFilesResolver } from './infrastructure/contract-files-resolver';
import { ContractPaymentMapper } from './infrastructure/contract-payment.mapper';
import { ContractMapper } from './infrastructure/contract.mapper';
import { ContractRepository } from './infrastructure/contract.repository';
import { ContractController } from './presentation/contract.controller';

@Module({
  imports: [StorageModule, SeasonModule, UserModule, NotificationModule],
  controllers: [ContractController],
  providers: [
    ContractMapper,
    ContractPaymentMapper,
    ContractFilesResolver,
    CreateContractUseCase,
    UpdateContractUseCase,
    DeleteContractUseCase,
    FindContractsUseCase,
    FindOneContractUseCase,
    DeleteContractDocumentsUseCase,
    DeleteContractPaymentUseCase,
    DeleteContractPaymentDocumentsUseCase,
    CreateContractPaymentUseCase,
    UpdateContractPaymentUseCase,
    { provide: CONTRACT_REPOSITORY, useClass: ContractRepository },
  ],
  exports: [CONTRACT_REPOSITORY],
})
export class ContractsModule {}
