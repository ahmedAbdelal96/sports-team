import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { TrainingSession } from '../domain/training-session.entity';

@Injectable()
export class TrainingSessionMapper implements BaseMapper<any, TrainingSession> {
  async toDomain(dbRecord: any): Promise<TrainingSession | null> {
    if (!dbRecord) return null;

    return new TrainingSession(
      dbRecord.id,
      dbRecord.startDate,
      dbRecord.endDate,
      dbRecord.hallId,
      dbRecord.teamId,
      dbRecord.seasonId,
      dbRecord.createdAt,
      dbRecord.updatedAt,
      dbRecord.name,
      dbRecord.description,
      dbRecord.duration,
      dbRecord.status,
      dbRecord.hall,
      dbRecord.team,
      dbRecord.season,
      dbRecord.attendance,
      dbRecord.injuries,
    );
  }

  toPrisma(domain: TrainingSession): any {
    return {
      id: domain.id,
      teamId: domain.teamId,
      seasonId: domain.seasonId,
      name: domain.name,
      description: domain.description,
      startDate: domain.startDate ? new Date(domain.startDate) : undefined,
      endDate: domain.endDate ? new Date(domain.endDate) : undefined,
      hallId: domain.hallId,
      status: domain.status,
    };
  }
}
