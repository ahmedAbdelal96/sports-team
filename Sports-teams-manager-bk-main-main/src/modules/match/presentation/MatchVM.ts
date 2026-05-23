import { Expose, plainToClass, Type } from 'class-transformer';
import { HallVM } from 'src/modules/hall/presentation/HallVM';
import { InjuryVM } from 'src/modules/injury/presentation/InjuryVM';
import { LeagueVM } from 'src/modules/league/presentation/LeagueVM';
import { PenaltyVM } from 'src/modules/penalty/presentation/PenaltyVM';
import { SeasonVM } from 'src/modules/season/presentation/SeasonVM';
import { TeamVM } from 'src/modules/team/presentation/TeamVM';
import { UserVM } from 'src/modules/user/presentation/UserVM';
import { Match } from '../domain/match.entity';

export class MatchVM {
  @Expose()
  id: string;

  @Expose()
  @Type(() => TeamVM)
  team: TeamVM;

  @Expose()
  @Type(() => SeasonVM)
  season: SeasonVM;

  @Expose()
  @Type(() => HallVM)
  hall: HallVM;

  //TODO
  @Expose()
  attendance: any[];

  @Expose()
  @Type(() => InjuryVM)
  injuries: InjuryVM[];

  @Expose()
  @Type(() => PenaltyVM)
  penalties: PenaltyVM[];

  @Expose()
  @Type(() => LeagueVM)
  league: LeagueVM;

  @Expose()
  name: string;

  @Expose()
  arabicName: string;

  @Expose()
  date: Date;

  @Expose()
  opponent: string;

  @Expose()
  matchLocation: string;

  @Expose()
  score: string;

  @Expose()
  resultType: string;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  @Expose()
  @Type(() => UserVM)
  mainPlayers: UserVM[];

  @Expose()
  @Type(() => UserVM)
  subPlayers: UserVM[];

  @Expose()
  @Type(() => UserVM)
  administratives: UserVM[];

  @Expose()
  documents: string[];

  static toViewModel(match: Match): MatchVM {
    return plainToClass(MatchVM, match, {
      excludeExtraneousValues: true,
    });
  }
}
