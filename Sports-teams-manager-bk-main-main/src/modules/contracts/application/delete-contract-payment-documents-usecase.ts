import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import {
  CONTRACT_REPOSITORY,
  IContractRepository,
} from '../domain/contract.repository.interface';

@Injectable()
export class DeleteContractPaymentDocumentsUseCase {
  constructor(
    @Inject(CONTRACT_REPOSITORY)
    private readonly contractRepository: IContractRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
  ) {}

  async execute(id: string, documentUrl: string): Promise<void> {
    const payment = await this.contractRepository.findContractPaymentById(id);

    if (!payment) {
      throw new NotFoundException(`Contract payment with ID ${id} not found`);
    }

    // Delete the document file
    const fileUuid = await this.storageService.getFileUUID(documentUrl);
    await this.storageService.deleteItem(
      FilesLocationsEnum.contractPayments,
      fileUuid,
    );

    // Remove document from the payment's documents array
    const updatedDocuments = payment.documents.filter(
      (doc) => doc !== fileUuid,
    );

    // Update payment with the new documents array
    await this.contractRepository.deleteContractPaymentDocuments(
      id,
      updatedDocuments,
    );
  }
}
