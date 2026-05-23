import { User } from 'src/modules/user/domain/user.entity';
import { LeftOrRight } from 'src/types/left-right.types';
import { PlayerStatus } from 'src/types/player-status.type';
import { generateUUID } from 'src/utils/generate-uuid';

export class Profile {
  constructor(
    public readonly userId: string,
    public readonly passportNumber: String,
    public readonly address: string,
    public readonly arabicAddress: string,
    public readonly civilNumberExpireDate: Date,
    public readonly passportNumberStartDate: Date,
    public readonly passportNumberExpireDate: Date,
    public readonly tall: string,
    public readonly weight: string,
    public readonly tshirtNumber: string,
    public readonly position: string,
    public readonly birthLocation: string,
    public readonly playerStatus: PlayerStatus,
    public readonly dateLoanedFromClub: Date,
    public readonly dateLoanedToClub: Date,
    public readonly loanStartDate: Date,
    public readonly loanEndDate: Date,
    public readonly loanedToClub: string,
    public readonly loanedFromClub: string,
    public readonly clubJoinDate: Date,
    public readonly previousClub: string,
    public readonly leftOrRight: LeftOrRight,
    public birthCertificateFiles: string[],
    public passportFiles: string[],
    public civilNumberFiles: string[],
    public loanContractFiles: string[],
    public readonly id: string = generateUUID(),
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
    public readonly user?: User,
  ) {}
}
