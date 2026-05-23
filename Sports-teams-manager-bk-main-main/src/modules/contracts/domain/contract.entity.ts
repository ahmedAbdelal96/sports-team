import { Season } from 'src/modules/season/domain/season.entity';
import { Team } from 'src/modules/team/domain/team.entity';
import { User } from 'src/modules/user/domain/user.entity';
import { generateUUID } from 'src/utils/generate-uuid';
import { ContractPayment } from './contract-payment.entity';

export class Contract {
  constructor(
    public readonly userId: string,
    public readonly teamId: string,
    public readonly seasonId: string,
    public readonly totalDues: number,
    public readonly id: string = generateUUID(),
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
    public readonly amountRecieved: number = 0,
    public documents?: string[],
    public readonly user?: User,
    public readonly team?: Team,
    public readonly season?: Season,
    public contractPayments?: ContractPayment[],
  ) {}
}
