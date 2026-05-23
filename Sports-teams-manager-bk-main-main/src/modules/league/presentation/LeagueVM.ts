import { Expose, plainToClass, Type } from 'class-transformer';
import { MatchVM } from 'src/modules/match/presentation/MatchVM';
import { SeasonVM } from 'src/modules/season/presentation/SeasonVM';
import { TeamVM } from 'src/modules/team/presentation/TeamVM';
import { League } from '../domain/league.entity';

export class LeagueVM {
  @Expose()
  id: string;

  @Expose()
  @Type(() => TeamVM)
  team: TeamVM;

  @Expose()
  @Type(() => SeasonVM)
  season: SeasonVM;

  @Expose()
  @Type(() => MatchVM)
  matches: MatchVM[];

  @Expose()
  name: string;

  @Expose()
  startDate: Date;

  @Expose()
  arabicName: string;

  @Expose()
  location: string;

  @Expose()
  endDate: Date;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  static toViewModel(league: League): LeagueVM {
    return plainToClass(LeagueVM, league, {
      excludeExtraneousValues: true,
    });
  }
}
