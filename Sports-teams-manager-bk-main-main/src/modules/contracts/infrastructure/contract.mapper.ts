import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { Contract } from '../domain/contract.entity';
import { ContractPaymentMapper } from './contract-payment.mapper';

@Injectable()
export class ContractMapper implements BaseMapper<any, Contract> {
  constructor(private readonly contractPaymentMapper: ContractPaymentMapper) {}

  async toDomain(dbRecord: any): Promise<Contract | null> {
    if (!dbRecord) return null;

    let contractPayments = undefined;
    if (dbRecord.contractPayments) {
      contractPayments = await Promise.all(
        dbRecord.contractPayments.map((payment) =>
          this.contractPaymentMapper.toDomain(payment),
        ),
      );
    }

    return new Contract(
      dbRecord.userId,
      dbRecord.teamId,
      dbRecord.seasonId,
      dbRecord.totalDues,
      dbRecord.id,
      dbRecord.createdAt,
      dbRecord.updatedAt,
      dbRecord.amountRecieved,
      dbRecord.documents,
      dbRecord.user,
      dbRecord.team,
      dbRecord.season,
      contractPayments,
    );
  }

  toPrisma(domain: Contract): any {
    return {
      id: domain.id,
      userId: domain.userId,
      teamId: domain.teamId,
      seasonId: domain.seasonId,
      totalDues: domain.totalDues,
      amountRecieved: domain.amountRecieved,
      documents: domain.documents,
    };
  }
}
