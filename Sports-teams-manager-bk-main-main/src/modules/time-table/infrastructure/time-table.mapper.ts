import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { TimeTable } from '../domain/time-table.entity';

@Injectable()
export class TimeTableMapper implements BaseMapper<any, TimeTable> {
  async toDomain(dbRecord: any): Promise<TimeTable | null> {
    if (!dbRecord) return null;

    return new TimeTable(
      dbRecord.teamId,
      dbRecord.seasonId,
      dbRecord.name,
      dbRecord.description,
      dbRecord.startDate,
      dbRecord.id,
      dbRecord.createdAt,
      dbRecord.updatedAt,
      dbRecord.team,
      dbRecord.season,
      dbRecord.documents,
    );
  }

  toPrisma(domain: TimeTable): any {
    return {
      id: domain.id,
      teamId: domain.teamId,
      seasonId: domain.seasonId,
      name: domain.name,
      description: domain.description,
      startDate: domain.startDate,
      documents: domain.documents,
    };
  }
}
