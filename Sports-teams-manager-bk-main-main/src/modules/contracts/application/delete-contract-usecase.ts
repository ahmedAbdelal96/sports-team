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
export class DeleteContractUseCase {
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
      const contract = await this.contractRepository.findById(id);

      if (!contract) {
        throw new NotFoundException(`Contract with ID ${id} not found`);
      }

      // Delete all document files associated with the contract
      if (contract.documents && contract.documents.length > 0) {
        await Promise.all(
          contract.documents.map(async (document) => {
            const fileUuid = await this.storageService.getFileUUID(document);
            await this.storageService.deleteItem(
              FilesLocationsEnum.contracts,
              fileUuid,
            );
          }),
        );
      }

      // Delete all document files associated with the contract payments
      if (contract.contractPayments && contract.contractPayments.length > 0) {
        await Promise.all(
          contract.contractPayments.flatMap((payment) => {
            if (payment.documents && payment.documents.length > 0) {
              return payment.documents.map(async (document) => {
                const fileUuid =
                  await this.storageService.getFileUUID(document);
                await this.storageService.deleteItem(
                  FilesLocationsEnum.contractPayments,
                  fileUuid,
                );
              });
            }
            return [];
          }),
        );
      }

      await this.contractRepository.delete(id);

      this.pushNotificationService.sendToDevice({
        title: 'تم حذف عقد',
        body: `تم حذف عقد سابق للك لمعرفة التفاصيل اضغط هنا`,
        FCMToken: contract.user.FCMToken,
        data: `/contract?id=${contract.id}`,
        readOrNot: false,
        eventDate: contract.createdAt,
      });
    }

    return;
  }
}
