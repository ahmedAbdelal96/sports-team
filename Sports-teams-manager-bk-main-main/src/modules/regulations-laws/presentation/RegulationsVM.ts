import { Expose, plainToClass, Type } from 'class-transformer';
import { SeasonVM } from 'src/modules/season/presentation/SeasonVM';
import { TeamVM } from 'src/modules/team/presentation/TeamVM';
import { RegulationsAndLaws } from '../domain/regulations.entity';

export class RegulationsAndLawsVM {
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
  documents: string[];

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  static toViewModel(
    regulationsAndLaws: RegulationsAndLaws,
  ): RegulationsAndLawsVM {
    return plainToClass(RegulationsAndLawsVM, regulationsAndLaws, {
      excludeExtraneousValues: true,
    });
  }
}
