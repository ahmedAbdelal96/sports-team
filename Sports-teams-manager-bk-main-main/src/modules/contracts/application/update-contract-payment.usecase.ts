import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IPushNotificationService,
  PUSH_NOTIFICATION_SERVICE,
} from 'src/modules/notification/push-notification/domain/push-notification.service.interface';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { ContractPayment } from '../domain/contract-payment.entity';
import {
  CONTRACT_REPOSITORY,
  IContractRepository,
} from '../domain/contract.repository.interface';

@Injectable()
export class UpdateContractPaymentUseCase {
  constructor(
    @Inject(CONTRACT_REPOSITORY)
    private readonly contractRepository: IContractRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(
    id: string,
    input: Partial<ContractPayment>,
    files?: Express.Multer.File[],
  ): Promise<ContractPayment> {
    const payment = await this.contractRepository.findContractPaymentById(id);
    if (!payment) {
      throw new NotFoundException(`Contract payment with ID ${id} not found`);
    }

    let newDocuments: string[] = [];

    if (files?.length) {
      newDocuments = await Promise.all(
        files.map(async (file) => {
          return await this.storageService.upload(
            FilesLocationsEnum.contractPayments,
            file,
          );
        }),
      );
    }

    // Combine existing and new documents
    if (newDocuments.length > 0) {
      input.documents = [...(payment.documents || []), ...newDocuments];
    }

    // If amount is being updated, update the contract's amountRecieved
    if (input.amount && input.amount !== payment.amount) {
      const contract = await this.contractRepository.findById(
        payment.contractId,
      );
      if (contract) {
        // Adjust the amountRecieved by subtracting the old amount and adding the new amount
        const amountRecieved =
          contract.amountRecieved - payment.amount + input.amount;
        await this.contractRepository.update(payment.contractId, {
          amountRecieved,
        });
      }
    }

    this.pushNotificationService.sendToDevice({
      title: 'تم تعديل مدفوعات جديدة',
      body: `تم تعديل مدفوعات جديدة للك لمعرفة التفاصيل اضغط هنا`,
      FCMToken: payment.contract.user.FCMToken,
      data: `/contract-payment?id=${payment.id}`,
      readOrNot: false,
      eventDate: payment.createdAt,
    });

    return await this.contractRepository.updateContractPayment(id, input);
  }
}
