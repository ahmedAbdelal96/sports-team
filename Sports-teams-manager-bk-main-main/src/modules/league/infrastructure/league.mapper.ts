import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { League } from '../domain/league.entity';

@Injectable()
export class LeagueMapper implements BaseMapper<any, League> {
  async toDomain(dbRecord: any): Promise<League | null> {
    if (!dbRecord) return null;

    return new League(
      dbRecord.id,
      dbRecord.teamId,
      dbRecord.seasonId,
      dbRecord.name,
      dbRecord.arabicName,
      dbRecord.startDate,
      dbRecord.endDate,
      dbRecord.location,
      dbRecord.createdAt,
      dbRecord.updatedAt,
      dbRecord.team,
      dbRecord.season,
      dbRecord.matches,
    );
  }

  toPrisma(domain: League): any {
    return {
      id: domain.id,
      teamId: domain.teamId,
      seasonId: domain.seasonId,
      name: domain.name,
      arabicName: domain.arabicName,
      location: domain.location,
      startDate: domain.startDate ? new Date(domain.startDate) : undefined,
      endDate: domain.endDate ? new Date(domain.endDate) : undefined,
    };
  }
}
