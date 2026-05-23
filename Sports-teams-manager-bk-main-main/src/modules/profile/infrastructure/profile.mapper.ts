import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { Profile } from '../domain/profile.entity';
@Injectable()
export class ProfileMapper implements BaseMapper<any, Profile> {
  async toDomain(dbRecord: any): Promise<Profile | null> {
    if (!dbRecord) return null;

    return new Profile(
      dbRecord.userId,
      dbRecord.passportNumber,
      dbRecord.address,
      dbRecord.arabicAddress,
      dbRecord.civilNumberExpireDate,
      dbRecord.passportNumberStartDate,
      dbRecord.passportNumberExpireDate,
      dbRecord.tall,
      dbRecord.weight,
      dbRecord.tshirtNumber,
      dbRecord.position,
      dbRecord.birthLocation,
      dbRecord.playerStatus,
      dbRecord.dateLoanedFromClub,
      dbRecord.dateLoanedToClub,
      dbRecord.loanStartDate,
      dbRecord.loanEndDate,
      dbRecord.loanedToClub,
      dbRecord.loanedFromClub,
      dbRecord.clubJoinDate,
      dbRecord.previousClub,
      dbRecord.leftOrRight,
      dbRecord.birthCertificateFiles,
      dbRecord.passportFiles,
      dbRecord.civilNumberFiles,
      dbRecord.loanContractFiles,
      dbRecord.id,
      dbRecord.createdAt,
      dbRecord.updatedAt,
      dbRecord.user,
    );
  }

  async toPrisma(domain: Profile): Promise<any> {
    return {
      id: domain.id,
      passportNumber: domain.passportNumber,
      address: domain.address,
      arabicAddress: domain.arabicAddress,
      civilNumberExpireDate: domain.civilNumberExpireDate
        ? new Date(domain.civilNumberExpireDate)
        : undefined,
      passportNumberStartDate: domain.passportNumberStartDate
        ? new Date(domain.passportNumberStartDate)
        : undefined,
      passportNumberExpireDate: domain.passportNumberExpireDate
        ? new Date(domain.passportNumberExpireDate)
        : undefined,
      tall: domain.tall,
      weight: domain.weight,
      tshirtNumber: domain.tshirtNumber,
      position: domain.position,
      birthLocation: domain.birthLocation,
      playerStatus: domain.playerStatus,
      dateLoanedFromClub: domain.dateLoanedFromClub
        ? new Date(domain.dateLoanedFromClub)
        : undefined,
      dateLoanedToClub: domain.dateLoanedToClub
        ? new Date(domain.dateLoanedToClub)
        : undefined,
      loanStartDate: domain.loanStartDate
        ? new Date(domain.loanStartDate)
        : undefined,
      loanEndDate: domain.loanEndDate
        ? new Date(domain.loanEndDate)
        : undefined,
      loanedToClub: domain.loanedToClub,
      loanedFromClub: domain.loanedFromClub,
      clubJoinDate: domain.clubJoinDate
        ? new Date(domain.clubJoinDate)
        : undefined,
      previousClub: domain.previousClub,
      leftOrRight: domain.leftOrRight,
      birthCertificateFiles: domain.birthCertificateFiles ?? [],
      passportFiles: domain.passportFiles ?? [],
      civilNumberFiles: domain.civilNumberFiles ?? [],
      loanContractFiles: domain.loanContractFiles ?? [],
    };
  }
}
