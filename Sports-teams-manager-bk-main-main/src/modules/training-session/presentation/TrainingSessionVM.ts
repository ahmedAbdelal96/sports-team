import { Expose, plainToClass, Type } from 'class-transformer';
import { HallVM } from 'src/modules/hall/presentation/HallVM';
import { InjuryVM } from 'src/modules/injury/presentation/InjuryVM';
import { SeasonVM } from 'src/modules/season/presentation/SeasonVM';
import { TeamVM } from 'src/modules/team/presentation/TeamVM';
import { TrainingSession } from '../domain/training-session.entity';
export class TrainingSessionVM {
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
  startDate: Date;

  @Expose()
  endDate: Date;

  @Expose()
  name: string;

  @Expose()
  description: string;

  @Expose()
  duration: number;

  @Expose()
  status: string;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  static toViewModel(trainingSession: TrainingSession): TrainingSessionVM {
    return plainToClass(TrainingSessionVM, trainingSession, {
      excludeExtraneousValues: true,
    });
  }
}
