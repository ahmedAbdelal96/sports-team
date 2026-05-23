import { Season } from 'src/modules/season/domain/season.entity';
import { Team } from 'src/modules/team/domain/team.entity';
import { User } from 'src/modules/user/domain/user.entity';
import { PenaltyType } from 'src/types/penalty-type';
import { generateUUID } from 'src/utils/generate-uuid';

export class Penalty {
  constructor(
    public readonly userId: string,
    public readonly teamId: string,
    public issuedById: string,
    public seasonId: string,
    public readonly reason: string,
    public readonly resolutionDate: Date,
    public readonly penaltyType: PenaltyType,
    public readonly id: string = generateUUID(),
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
    public readonly penaltyNumber?: string,
    public readonly playground?: string,
    public readonly fromDate?: Date,
    public readonly toDate?: Date,
    public readonly fineAmount?: number,
    public documents?: string[],
    public readonly matchId?: string,
    //TODO
    public readonly match?: any,
    public readonly user?: User,
    public readonly team?: Team,

    public readonly issuedBy?: User,
    public readonly season?: Season,
  ) {}
}
