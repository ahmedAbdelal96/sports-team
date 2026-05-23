import { Expose, plainToClass, Type } from 'class-transformer';
import { SeasonVM } from 'src/modules/season/presentation/SeasonVM';
import { TeamVM } from 'src/modules/team/presentation/TeamVM';
import { UserVM } from 'src/modules/user/presentation/UserVM';
import { Injury } from '../domain/injury.entity';

export class InjuryVM {
  @Expose()
  id: string;

  @Expose()
  @Type(() => UserVM)
  user: UserVM;

  @Expose()
  @Type(() => TeamVM)
  team: TeamVM;

  @Expose()
  @Type(() => SeasonVM)
  season: SeasonVM;

  @Expose()
  fromDate: Date;

  @Expose()
  toDate: Date;

  @Expose()
  severity: string;

  @Expose()
  injuryNumber: string;

  @Expose()
  reason: string;

  @Expose()
  treatmentDuration: string;

  @Expose()
  treatmentCost: number;

  //TODO
  @Expose()
  match: any;

  @Expose()
  trainingSession: any;

  @Expose()
  camp: any;

  @Expose()
  fitnessSchedule: any;

  @Expose()
  documents: string[];

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  static toViewModel(injury: Injury): InjuryVM {
    return plainToClass(InjuryVM, injury, {
      excludeExtraneousValues: true,
    });
  }
}
