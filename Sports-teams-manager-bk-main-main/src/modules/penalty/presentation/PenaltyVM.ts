import { Expose, plainToClass, Type } from 'class-transformer';
import { SeasonVM } from 'src/modules/season/presentation/SeasonVM';
import { TeamVM } from 'src/modules/team/presentation/TeamVM';
import { UserVM } from 'src/modules/user/presentation/UserVM';
import { Penalty } from '../domain/penalty.entity';

export class PenaltyVM {
  @Expose()
  id: string;

  @Expose()
  @Type(() => UserVM)
  user: UserVM;

  @Expose()
  @Type(() => TeamVM)
  team: TeamVM;

  @Expose()
  @Type(() => UserVM)
  issuedBy: UserVM;

  @Expose()
  @Type(() => SeasonVM)
  season: SeasonVM;

  @Expose()
  penaltyType: string;

  @Expose()
  penaltyNumber: string;

  @Expose()
  playground: string;

  @Expose()
  fromDate: Date;

  @Expose()
  toDate: Date;

  @Expose()
  fineAmount: number;

  @Expose()
  reason: string;

  @Expose()
  resolutionDate: Date;

  @Expose()
  documents: string[];

  //TODO
  @Expose()
  match: any;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  static toViewModel(penalty: Penalty): PenaltyVM {
    return plainToClass(PenaltyVM, penalty, {
      excludeExtraneousValues: true,
    });
  }
}
