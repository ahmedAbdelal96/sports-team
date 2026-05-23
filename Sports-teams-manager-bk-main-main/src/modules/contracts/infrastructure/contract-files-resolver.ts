import { Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { ContractPayment } from '../domain/contract-payment.entity';
import { Contract } from '../domain/contract.entity';

@Injectable()
export class ContractFilesResolver {
  constructor(
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
  ) {}

  async resolve(contract: Contract): Promise<Contract> {
    if (contract.documents) {
      contract.documents = await Promise.all(
        contract.documents.map(async (document) => {
          return await this.storageService.getFileLink(
            FilesLocationsEnum.contracts,
            document,
          );
        }),
      );
    }

    if (contract.contractPayments) {
      contract.contractPayments = await Promise.all(
        contract.contractPayments.map(async (payment) => {
          return await this.resolveContractPayment(payment);
        }),
      );
    }

    if (contract.user) {
      if (contract.user.avatar) {
        contract.user.avatar = await this.storageService.getFileLink(
          FilesLocationsEnum.usersAvatars,
          contract.user.avatar,
        );
      }
    }

    if (contract.team) {
      if (contract.team.logo) {
        contract.team.logo = await this.storageService.getFileLink(
          FilesLocationsEnum.teamsLogos,
          contract.team.logo,
        );
      }
    }

    return contract;
  }

  async resolveContractPayment(
    payment: ContractPayment,
  ): Promise<ContractPayment> {
    if (payment.documents) {
      payment.documents = await Promise.all(
        payment.documents.map(async (document) => {
          return await this.storageService.getFileLink(
            FilesLocationsEnum.contractPayments,
            document,
          );
        }),
      );
    }

    return payment;
  }
}
