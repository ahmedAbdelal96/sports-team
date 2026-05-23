import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { Season } from 'src/modules/season/domain/season.entity';

@Injectable()
export class SeasonMapper implements BaseMapper<any, Season> {
  async toDomain(dbRecord: any): Promise<Season | null> {
    if (!dbRecord) return null;

    return new Season(
      dbRecord.name,
      new Date(dbRecord.startDate),
      new Date(dbRecord.endDate),
      dbRecord.id,
      dbRecord.createdAt ? new Date(dbRecord.createdAt) : undefined,
      dbRecord.updatedAt ? new Date(dbRecord.updatedAt) : undefined,
      dbRecord.attendances,
      dbRecord.penalties,
      dbRecord.injuries,
      dbRecord.timeTables,
      dbRecord.trainingSessions,
      dbRecord.camps,
      dbRecord.regulations,
      dbRecord.fitnessSchedules,
      dbRecord.matches,
      dbRecord.Contract,
      dbRecord.League,
    );
  }

  async toPrisma(domain: Season): Promise<any> {
    return {
      id: domain.id,
      name: domain.name,
      startDate: domain.startDate,
      endDate: domain.endDate,
    };
  }
}
