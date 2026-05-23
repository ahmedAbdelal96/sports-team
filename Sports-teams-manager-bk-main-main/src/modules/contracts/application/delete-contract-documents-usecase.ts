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
export class DeleteContractDocumentsUseCase {
  constructor(
    @Inject(CONTRACT_REPOSITORY)
    private readonly contractRepository: IContractRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
  ) {}

  async execute(id: string, documentUrl: string): Promise<void> {
    const contract = await this.contractRepository.findById(id);

    if (!contract) {
      throw new NotFoundException(`Contract with ID ${id} not found`);
    }

    // Delete the document file
    const fileUuid = await this.storageService.getFileUUID(documentUrl);
    await this.storageService.deleteItem(
      FilesLocationsEnum.contracts,
      fileUuid,
    );

    // Remove document from the contract's documents array
    const updatedDocuments = contract.documents.filter(
      (doc) => doc !== fileUuid,
    );

    console.log(updatedDocuments, 'updatedDocuments');

    // Update contract with the new documents array
    await this.contractRepository.deleteContractDocuments(id, updatedDocuments);
  }
}
