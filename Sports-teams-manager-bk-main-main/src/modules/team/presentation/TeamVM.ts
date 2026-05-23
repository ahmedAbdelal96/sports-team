import { Expose, plainToClass, Type } from 'class-transformer';
import { ClubVM } from 'src/modules/club/presentation/ClubVM';
import { RoleVM } from 'src/modules/roles & permissions/roles/presentation/RoleVM';
import { SportVM } from 'src/modules/sport/presentation/SportVM';
import { UserVM } from 'src/modules/user/presentation/UserVM';
import { Team } from '../domain/team.entity';

export class TeamVM {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  arabicName: string;

  @Expose()
  logo?: string;

  @Expose()
  subscriptionStart: Date;

  @Expose()
  subscriptionEnd: Date;

  @Expose()
  @Type(() => UserVM)
  users?: UserVM[];

  @Expose()
  @Type(() => SportVM)
  sport?: SportVM;

  @Expose()
  @Type(() => ClubVM)
  club?: ClubVM;

  @Expose()
  trainingSessions: any[];

  @Expose()
  camps: any[];

  @Expose()
  timeTables: any[];

  @Expose()
  regulations: any[];

  @Expose()
  fitnessSchedules: any[];

  @Expose()
  matches: any[];

  @Expose()
  Contract: any[];

  @Expose()
  leagues: any[];

  @Expose()
  @Type(() => RoleVM)
  roles: RoleVM[];

  @Expose()
  createdAt?: Date;

  @Expose()
  updatedAt?: Date;

  static toViewModel(team: Team): TeamVM {
    return plainToClass(TeamVM, team, {
      excludeExtraneousValues: true,
    });
  }

  static toViewModels(teams: Team[]): TeamVM[] {
    return teams.map(TeamVM.toViewModel);
  }
}
