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
import {
  CONTRACT_REPOSITORY,
  IContractRepository,
} from '../domain/contract.repository.interface';

@Injectable()
export class DeleteContractPaymentUseCase {
  constructor(
    @Inject(CONTRACT_REPOSITORY)
    private readonly contractRepository: IContractRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(ids: string[]): Promise<void> {
    for (const id of ids) {
      const payment = await this.contractRepository.findContractPaymentById(id);

      if (!payment) {
        throw new NotFoundException(`Contract payment with ID ${id} not found`);
      }

      // Delete all document files associated with the payment
      if (payment.documents && payment.documents.length > 0) {
        await Promise.all(
          payment.documents.map(async (document) => {
            const fileUuid = await this.storageService.getFileUUID(document);
            await this.storageService.deleteItem(
              FilesLocationsEnum.contractPayments,
              fileUuid,
            );
          }),
        );
      }

      // Update the contract's amountRecieved
      const contract = await this.contractRepository.findById(
        payment.contractId,
      );
      if (contract) {
        const amountRecieved = Math.max(
          0,
          contract.amountRecieved - payment.amount,
        );
        await this.contractRepository.update(payment.contractId, {
          amountRecieved,
        });
      }

      await this.contractRepository.deleteContractPayment(id);

      this.pushNotificationService.sendToDevice({
        title: 'تم حذف مدفوعات جديدة',
        body: `تم حذف مدفوعات جديدة للك لمعرفة التفاصيل اضغط هنا`,
        FCMToken: payment.contract.user.FCMToken,
        data: `/contract-payment?id=${payment.id}`,
        readOrNot: false,
        eventDate: payment.createdAt,
      });
    }

    return;
  }
}
