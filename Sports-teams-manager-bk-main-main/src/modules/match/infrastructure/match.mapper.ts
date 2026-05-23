import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { Match } from '../domain/match.entity';

@Injectable()
export class MatchMapper implements BaseMapper<any, Match> {
  async toDomain(dbRecord: any): Promise<Match | null> {
    if (!dbRecord) return null;

    return new Match(
      dbRecord.id,
      dbRecord.name,
      dbRecord.arabicName,
      dbRecord.date,
      dbRecord.matchLocation,
      dbRecord.opponent,
      dbRecord.resultType,
      dbRecord.seasonId,
      dbRecord.teamId,
      dbRecord.createdAt,
      dbRecord.updatedAt,
      dbRecord.leagueId,
      dbRecord.hallId,
      dbRecord.score,
      dbRecord.hall,
      dbRecord.team,
      dbRecord.season,
      dbRecord.league,
      dbRecord.attendance,
      dbRecord.injuries,
      dbRecord.penalties,
      dbRecord.mainPlayersIds,
      dbRecord.subPlayersIds,
      dbRecord.administrativesIds,
      dbRecord.mainPlayers,
      dbRecord.subPlayers,
      dbRecord.administratives,
      dbRecord.documents,
    );
  }

  toPrisma(domain: Match): any {
    console.log(domain);
    return {
      id: domain.id,
      teamId: domain.teamId,
      seasonId: domain.seasonId,
      name: domain.name,
      arabicName: domain.arabicName,
      documents: domain.documents,
      date: domain.date ? new Date(domain.date) : undefined,
      matchLocation: domain.matchLocation,
      opponent: domain.opponent,
      resultType: domain.resultType,
      hallId: domain.hallId && domain.hallId !== '' ? domain.hallId : undefined,
      score: domain.score,
      leagueId:
        domain.leagueId && domain.leagueId !== '' ? domain.leagueId : undefined,
      mainPlayersIds:
        typeof domain.mainPlayersIds === 'string'
          ? JSON.parse(domain.mainPlayersIds)
          : domain.mainPlayersIds,
      subPlayersIds:
        typeof domain.subPlayersIds === 'string'
          ? JSON.parse(domain.subPlayersIds)
          : domain.subPlayersIds,
      administrativesIds:
        typeof domain.administrativesIds === 'string'
          ? JSON.parse(domain.administrativesIds)
          : domain.administrativesIds,
    };
  }
}
