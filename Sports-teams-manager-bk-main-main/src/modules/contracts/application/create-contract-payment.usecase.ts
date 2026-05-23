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
export class CreateContractPaymentUseCase {
  constructor(
    @Inject(CONTRACT_REPOSITORY)
    private readonly contractRepository: IContractRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(
    input: Omit<ContractPayment, 'id' | 'createdAt' | 'updatedAt'>,
    files?: Express.Multer.File[],
  ): Promise<ContractPayment> {
    // Verify contract exists
    const contract = await this.contractRepository.findById(input.contractId);
    if (!contract) {
      throw new NotFoundException(
        `Contract with ID ${input.contractId} not found`,
      );
    }

    let documents: string[] = [];

    if (files?.length) {
      documents = await Promise.all(
        files.map(async (file) => {
          return await this.storageService.upload(
            FilesLocationsEnum.contractPayments,
            file,
          );
        }),
      );
    }

    const payment = new ContractPayment(
      input.amount,
      input.paymentDate,
      input.dateOfReceipt,
      input.contractId,
      undefined,
      undefined,
      undefined,
      documents,
    );

    const createdPayment =
      await this.contractRepository.createContractPayment(payment);

    // Update the contract's amountRecieved
    const amountRecieved = contract.amountRecieved + input.amount;
    await this.contractRepository.update(input.contractId, { amountRecieved });

    this.pushNotificationService.sendToDevice({
      title: 'تم إنشاء مدفوعات جديدة',
      body: `تم إنشاء مدفوعات جديدة للك لمعرفة التفاصيل اضغط هنا`,
      FCMToken: contract.user.FCMToken,
      data: `/contract-payment?id=${createdPayment.id}`,
      readOrNot: false,
      eventDate: createdPayment.createdAt,
    });

    return createdPayment;
  }
}
