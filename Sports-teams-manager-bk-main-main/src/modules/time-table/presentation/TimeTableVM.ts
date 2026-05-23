import { Expose, plainToClass, Type } from 'class-transformer';
import { SeasonVM } from 'src/modules/season/presentation/SeasonVM';
import { TeamVM } from 'src/modules/team/presentation/TeamVM';
import { TimeTable } from '../domain/time-table.entity';

export class TimeTableVM {
  @Expose()
  id: string;

  @Expose()
  @Type(() => TeamVM)
  team: TeamVM;

  @Expose()
  @Type(() => SeasonVM)
  season: SeasonVM;

  @Expose()
  name: string;

  @Expose()
  description: string;

  @Expose()
  startDate: Date;

  @Expose()
  documents: string[];

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  static toViewModel(timeTable: TimeTable): TimeTableVM {
    return plainToClass(TimeTableVM, timeTable, {
      excludeExtraneousValues: true,
    });
  }
}
