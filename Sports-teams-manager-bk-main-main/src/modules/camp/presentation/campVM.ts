import { Expose, plainToClass, Type } from 'class-transformer';
import { InjuryVM } from 'src/modules/injury/presentation/InjuryVM';
import { SeasonVM } from 'src/modules/season/presentation/SeasonVM';
import { TeamVM } from 'src/modules/team/presentation/TeamVM';
import { Camp } from '../domain/camp.entity';
import { CampTrainingVM } from './campTrainingVM';

export class CampVM {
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
  arabicName: string;

  @Expose()
  description: string;

  @Expose()
  location: string;
  @Expose()
  startDate: Date;

  @Expose()
  endDate: Date;

  @Expose()
  documents: string[];

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  //TODO
  @Expose()
  attendances: any[];

  @Expose()
  @Type(() => InjuryVM)
  injuries: InjuryVM[];

  @Expose()
  @Type(() => CampTrainingVM)
  campTrainings: CampTrainingVM[];

  static toViewModel(camp: Camp): CampVM {
    return plainToClass(CampVM, camp, {
      excludeExtraneousValues: true,
    });
  }
}
