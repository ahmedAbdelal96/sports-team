import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { Injury } from '../domain/injury.entity';

@Injectable()
export class InjuryMapper implements BaseMapper<any, Injury> {
  async toDomain(dbRecord: any): Promise<Injury | null> {
    if (!dbRecord) return null;

    return new Injury(
      dbRecord.userId,
      dbRecord.teamId,
      dbRecord.seasonId,
      dbRecord.fromDate,
      dbRecord.toDate,
      dbRecord.severity,
      dbRecord.id,
      dbRecord.createdAt,
      dbRecord.updatedAt,
      dbRecord.injuryNumber,
      dbRecord.reason,
      dbRecord.treatmentDuration,
      dbRecord.treatmentCost,
      dbRecord.matchId,
      dbRecord.trainingSessionId,
      dbRecord.fitnessScheduleId,
      dbRecord.campId,
      dbRecord.documents,
      dbRecord.match,
      dbRecord.user,
      dbRecord.team,
      dbRecord.season,
      dbRecord.trainingSession,
      dbRecord.fitnessSchedule,
      dbRecord.camp,
    );
  }

  toPrisma(domain: Injury): any {
    return {
      id: domain.id,
      userId: domain.userId,
      teamId: domain.teamId,
      seasonId: domain.seasonId,
      fromDate: domain.fromDate ? new Date(domain.fromDate) : null,
      toDate: domain.toDate ? new Date(domain.toDate) : null,
      severity: domain.severity,
      injuryNumber: domain.injuryNumber,
      reason: domain.reason,
      treatmentDuration: domain.treatmentDuration,
      treatmentCost: domain.treatmentCost,
      documents: domain.documents,
      matchId: domain.matchId,
      trainingSessionId: domain.trainingSessionId,
      fitnessScheduleId: domain.fitnessScheduleId,
      campId: domain.campId,
    };
  }
}
