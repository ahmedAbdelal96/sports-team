import { Hall } from 'src/modules/hall/domain/hall.entity';
import { Injury } from 'src/modules/injury/domain/injury.entity';
import { League } from 'src/modules/league/domain/league.entity';
import { Penalty } from 'src/modules/penalty/domain/penalty.entity';
import { Season } from 'src/modules/season/domain/season.entity';
import { Team } from 'src/modules/team/domain/team.entity';
import { User } from 'src/modules/user/domain/user.entity';
import { MatchLocation } from 'src/types/match-location-type';
import { MatchResultType } from 'src/types/match-result-type';
import { generateUUID } from 'src/utils/generate-uuid';

export class Match {
  constructor(
    public readonly id: string = generateUUID(),
    public readonly name: string,
    public readonly arabicName: string,
    public readonly date: Date,
    public readonly matchLocation: MatchLocation,
    public readonly opponent: string,
    public readonly resultType: MatchResultType,
    public seasonId: string,
    public readonly teamId: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly leagueId?: string,
    public readonly hallId?: string,
    public readonly score?: string,
    public readonly hall?: Hall,
    public readonly team?: Team,
    public readonly season?: Season,
    public readonly league?: League,
    public readonly attendance?: any[],
    public readonly injuries?: Injury[],
    public readonly penalties?: Penalty[],
    public readonly mainPlayersIds?: string[],
    public readonly subPlayersIds?: string[],
    public readonly administrativesIds?: string[],
    public readonly mainPlayers?: User[],
    public readonly subPlayers?: User[],
    public readonly administratives?: User[],
    public documents?: string[],
  ) {}
}
