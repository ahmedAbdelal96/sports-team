import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { User } from 'src/modules/user/domain/user.entity';

@Injectable()
export class UserMapper implements BaseMapper<any, User> {
  async toDomain(dbRecord: any): Promise<User | null> {
    if (!dbRecord) return null;

    return new User(
      dbRecord.name,
      dbRecord.email,
      dbRecord.password,
      dbRecord.roleId,
      dbRecord.civilNumber,
      dbRecord.nationality,
      dbRecord.gender,
      dbRecord.tempPassword ?? true,
      dbRecord.id,
      dbRecord.role,
      dbRecord.teams,
      typeof dbRecord.teamsIds === 'string'
        ? JSON.parse(dbRecord.teamsIds)
        : dbRecord.teamsIds,
      dbRecord.arabicName,
      dbRecord.birthDate ? new Date(dbRecord.birthDate) : undefined,
      dbRecord.avatar,
      //check if dbRecord.phone is empty string or not
      dbRecord.phone === '' ||
      dbRecord.phone === 'undefined' ||
      dbRecord.phone === 'null'
        ? undefined
        : dbRecord.phone,
      dbRecord.FCMToken,
      dbRecord.createdAt ? new Date(dbRecord.createdAt) : undefined,
      dbRecord.updatedAt ? new Date(dbRecord.updatedAt) : undefined,
      dbRecord.profile,
      dbRecord.penalties,
      dbRecord.injuries,
      dbRecord.contracts,
      dbRecord.attendance,
      dbRecord.issuedPenalties,
      dbRecord.fitnessSchedules,
      dbRecord.notifications,
    );
  }

  async toPrisma(domain: User): Promise<any> {
    return {
      id: domain.id,
      name: domain.name,
      email: domain.email?.toLowerCase(),
      password: domain.password,
      roleId: domain.roleId,
      civilNumber: domain.civilNumber,
      nationality: domain.nationality,
      gender: domain.gender,
      tempPassword: domain.tempPassword,
      birthDate: domain.birthDate,
      phone: domain.phone,
      avatar: domain.avatar,
      FCMToken: domain.FCMToken,
      teamsIds: domain.teamsIds ?? [],
      arabicName: domain.arabicName,
    };
  }
}
