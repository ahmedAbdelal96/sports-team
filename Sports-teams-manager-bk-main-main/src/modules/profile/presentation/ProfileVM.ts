import { Expose, plainToClass, Type } from 'class-transformer';
import { UserVM } from 'src/modules/user/presentation/UserVM';
import { Profile } from '../domain/profile.entity';

export class ProfileVM {
  @Expose()
  id: string;

  @Expose()
  @Type(() => UserVM)
  user: UserVM;

  @Expose()
  passportNumber: string;

  @Expose()
  address: string;

  @Expose()
  arabicAddress: string;

  @Expose()
  civilNumberExpireDate: Date;

  @Expose()
  passportNumberStartDate: Date;

  @Expose()
  passportNumberExpireDate: Date;

  @Expose()
  tall: string;

  @Expose()
  weight: string;

  @Expose()
  tshirtNumber: string;

  @Expose()
  position: string;

  @Expose()
  birthLocation: string;

  @Expose()
  dateLoanedFromClub: Date;

  @Expose()
  dateLoanedToClub: Date;

  @Expose()
  loanStartDate: Date;

  @Expose()
  loanEndDate: Date;

  @Expose()
  loanedToClub: string;

  @Expose()
  loanedFromClub: string;

  @Expose()
  clubJoinDate: Date;

  @Expose()
  previousClub: string;

  @Expose()
  leftOrRight: string;

  @Expose()
  civilNumberFiles: string[];

  @Expose()
  loanContractFiles: string[];

  @Expose()
  birthCertificateFiles: string[];

  @Expose()
  passportFiles: string[];

  @Expose()
  createdAt?: Date;

  @Expose()
  updatedAt?: Date;

  static toViewModel(profile: Profile): ProfileVM {
    return plainToClass(ProfileVM, profile, {
      excludeExtraneousValues: true,
    });
  }
}
