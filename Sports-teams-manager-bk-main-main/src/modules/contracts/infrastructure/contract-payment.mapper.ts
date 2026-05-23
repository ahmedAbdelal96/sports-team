import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { ContractPayment } from '../domain/contract-payment.entity';

@Injectable()
export class ContractPaymentMapper implements BaseMapper<any, ContractPayment> {
  async toDomain(dbRecord: any): Promise<ContractPayment | null> {
    if (!dbRecord) return null;

    return new ContractPayment(
      dbRecord.amount,
      dbRecord.paymentDate,
      dbRecord.dateOfReceipt,
      dbRecord.contractId,
      dbRecord.id,
      dbRecord.createdAt,
      dbRecord.updatedAt,
      dbRecord.documents,
      dbRecord.contract,
      dbRecord.description,
    );
  }

  toPrisma(domain: ContractPayment): any {
    return {
      id: domain.id,
      amount: domain.amount,
      paymentDate: domain.paymentDate,
      dateOfReceipt: domain.dateOfReceipt,
      contractId: domain.contractId,
      documents: domain.documents,
      description: domain.description,
    };
  }
}
