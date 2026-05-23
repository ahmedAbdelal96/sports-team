import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { Team } from '../domain/team.entity';
@Injectable()
export class TeamMapper implements BaseMapper<any, Team> {
  async toDomain(dbRecord: any): Promise<Team | null> {
    if (!dbRecord) return null;

    return new Team(
      dbRecord.name,
      new Date(dbRecord.subscriptionStart),
      new Date(dbRecord.subscriptionEnd),
      dbRecord.clubId,
      dbRecord.sportId,
      dbRecord.id,
      dbRecord.createdAt ? new Date(dbRecord.createdAt) : undefined,
      dbRecord.updatedAt ? new Date(dbRecord.updatedAt) : undefined,
      dbRecord.logo,
      dbRecord.arabicName,
      dbRecord.users,
      dbRecord.trainingSessions,
      dbRecord.camps,
      dbRecord.timeTables,
      dbRecord.regulations,
      dbRecord.fitnessSchedules,
      dbRecord.matches,
      dbRecord.Attendance,
      dbRecord.Contract,
      dbRecord.leagues,
      dbRecord.roles,
      dbRecord.club,
      dbRecord.sport,
    );
  }

  async toPrisma(domain: Team): Promise<any> {
    return {
      id: domain.id,
      name: domain.name,
      subscriptionStart: domain.subscriptionStart,
      subscriptionEnd: domain.subscriptionEnd,
      clubId: domain.clubId,
      sportId: domain.sportId,
      logo: domain.logo,
      arabicName: domain.arabicName,
    };
  }
}
