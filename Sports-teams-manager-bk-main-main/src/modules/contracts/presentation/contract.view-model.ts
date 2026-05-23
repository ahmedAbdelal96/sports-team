import { Expose, plainToClass, Type } from 'class-transformer';
import { SeasonVM } from 'src/modules/season/presentation/SeasonVM';
import { TeamVM } from 'src/modules/team/presentation/TeamVM';
import { UserVM } from 'src/modules/user/presentation/UserVM';
import { Contract } from '../domain/contract.entity';
import { ContractPaymentVM } from './contract-payment.view-model';

export class ContractVM {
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
  totalDues: number;

  @Expose()
  amountRecieved: number;

  @Expose()
  documents: string[];

  @Expose()
  @Type(() => ContractPaymentVM)
  contractPayments: ContractPaymentVM[];

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  static toViewModel(contract: Contract): ContractVM {
    return plainToClass(ContractVM, contract, {
      excludeExtraneousValues: true,
    });
  }
}
