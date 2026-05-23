import { Expose, plainToClass, Type } from 'class-transformer';
import { ContractPayment } from '../domain/contract-payment.entity';
import { ContractVM } from './contract.view-model';

export class ContractPaymentVM {
  @Expose()
  id: string;

  @Expose()
  amount: number;

  @Expose()
  paymentDate: Date;

  @Expose()
  dateOfReceipt: Date;

  @Expose()
  @Type(() => ContractVM)
  contract: ContractVM;

  @Expose()
  documents: string[];

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  @Expose()
  description: string;

  static toViewModel(payment: ContractPayment): ContractPaymentVM {
    return plainToClass(ContractPaymentVM, payment, {
      excludeExtraneousValues: true,
    });
  }
}
