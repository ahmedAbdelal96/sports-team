import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { FitnessSchedule } from '../domain/fitness-schedule.entity';

@Injectable()
export class FitnessScheduleMapper implements BaseMapper<any, FitnessSchedule> {
  async toDomain(dbRecord: any): Promise<FitnessSchedule | null> {
    if (!dbRecord) return null;

    return new FitnessSchedule(
      dbRecord.name,
      dbRecord.description,
      dbRecord.userId,
      dbRecord.teamId,
      dbRecord.seasonId,
      dbRecord.startDate,
      dbRecord.endDate,
      typeof dbRecord.weekDays === 'string'
        ? JSON.parse(dbRecord.weekDays)
        : dbRecord.weekDays,
      dbRecord.id,
      dbRecord.createdAt,
      dbRecord.updatedAt,
      dbRecord.documents,
      dbRecord.user,
      dbRecord.team,
      dbRecord.season,
      dbRecord.injuries,
    );
  }

  toPrisma(domain: FitnessSchedule): any {
    return {
      id: domain.id,
      name: domain.name,
      description: domain.description,
      userId: domain.userId,
      teamId: domain.teamId,
      seasonId: domain.seasonId,
      startDate: domain.startDate,
      endDate: domain.endDate,
      weekDays: domain.weekDays,
      documents: domain.documents,
    };
  }
}
