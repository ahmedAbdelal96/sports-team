import { Expose, plainToClass, Type } from 'class-transformer';
import { ClubVM } from 'src/modules/club/presentation/ClubVM';
import { InjuryVM } from 'src/modules/injury/presentation/InjuryVM';
import { PenaltyVM } from 'src/modules/penalty/presentation/PenaltyVM';
import { ProfileVM } from 'src/modules/profile/presentation/ProfileVM';
import { TeamVM } from 'src/modules/team/presentation/TeamVM';
import { User } from 'src/modules/user/domain/user.entity';
import { RoleVM } from '../../roles & permissions/roles/presentation/RoleVM';

export class UserVM {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  arabicName: string;

  @Expose()
  @Type(() => RoleVM)
  role: RoleVM;

  @Expose()
  email: string;

  @Expose()
  civilNumber: string;

  @Expose()
  birthDate: Date;

  @Expose()
  gender: string;

  @Expose()
  nationality: string;

  @Expose()
  avatar: string;

  @Expose()
  phone: string;

  @Expose()
  tempPassword: boolean;

  @Expose()
  @Type(() => ClubVM)
  club: ClubVM;

  @Expose()
  @Type(() => TeamVM)
  teams: TeamVM[];

  @Expose()
  @Type(() => PenaltyVM)
  penalties: PenaltyVM[];

  @Expose()
  @Type(() => InjuryVM)
  injuries: InjuryVM[];

  @Expose()
  certificates: any;

  @Expose()
  contracts: any;

  @Expose()
  attendanceQRCodes: any;

  @Expose()
  @Type(() => ProfileVM)
  profile: ProfileVM;

  @Expose()
  attendance: any;

  @Expose()
  issuedPenalties: any;

  @Expose()
  fitnessSchedules: any;

  @Expose()
  notifications: any;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  static toViewModel(user: User): UserVM {
    return plainToClass(UserVM, user, {
      excludeExtraneousValues: true,
    });
  }
}
