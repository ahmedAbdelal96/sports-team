import { Expose, plainToClass, Type } from 'class-transformer';
import { SeasonVM } from 'src/modules/season/presentation/SeasonVM';
import { TeamVM } from 'src/modules/team/presentation/TeamVM';
import { UserVM } from 'src/modules/user/presentation/UserVM';
import { FitnessSchedule } from '../domain/fitness-schedule.entity';

export class FitnessScheduleVM {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  description: string;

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
  startDate: Date;

  @Expose()
  endDate: Date;

  @Expose()
  weekDays: string[];

  @Expose()
  documents: string[];

  @Expose()
  injuries: any[];

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  static toViewModel(fitnessSchedule: FitnessSchedule): FitnessScheduleVM {
    return plainToClass(FitnessScheduleVM, fitnessSchedule, {
      excludeExtraneousValues: true,
    });
  }
}
