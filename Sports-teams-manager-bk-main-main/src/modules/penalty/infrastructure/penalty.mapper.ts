import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { Penalty } from '../domain/penalty.entity';

@Injectable()
export class PenaltyMapper implements BaseMapper<any, Penalty> {
  async toDomain(dbRecord: any): Promise<Penalty | null> {
    if (!dbRecord) return null;

    return new Penalty(
      dbRecord.userId,
      dbRecord.teamId,
      dbRecord.issuedById,
      dbRecord.seasonId,
      dbRecord.reason,
      dbRecord.resolutionDate,
      dbRecord.penaltyType,
      dbRecord.id,
      dbRecord.createdAt,
      dbRecord.updatedAt,
      dbRecord.penaltyNumber,
      dbRecord.playground,
      dbRecord.fromDate,
      dbRecord.toDate,
      dbRecord.fineAmount,
      dbRecord.documents,
      dbRecord.matchId,
      dbRecord.match,
      dbRecord.user,
      dbRecord.team,
      dbRecord.issuedBy,
      dbRecord.season,
    );
  }

  toPrisma(domain: Penalty): any {
    return {
      id: domain.id,
      userId: domain.userId,
      teamId: domain.teamId,
      issuedById: domain.issuedById,
      seasonId: domain.seasonId,
      reason: domain.reason,
      resolutionDate: domain.resolutionDate,
      penaltyType: domain.penaltyType,
      penaltyNumber: domain.penaltyNumber,
      playground: domain.playground,
      fromDate: domain.fromDate,
      toDate: domain.toDate,
      fineAmount: domain.fineAmount,
      documents: domain.documents,
      matchId: domain.matchId,
    };
  }
}
