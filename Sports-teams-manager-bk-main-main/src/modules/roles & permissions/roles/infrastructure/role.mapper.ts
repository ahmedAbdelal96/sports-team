import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { Role } from 'src/modules/roles & permissions/roles/domain/roles.entity';

@Injectable()
export class RoleMapper implements BaseMapper<any, Role> {
  async toDomain(dbRecord: any): Promise<Role | null> {
    if (!dbRecord) {
      return null;
    }
    return new Role(
      dbRecord.name,
      dbRecord.permissionsIds,
      dbRecord.id,
      dbRecord.arabicName,
      dbRecord.users,
      dbRecord.permissions,
      dbRecord.createdAt,
      dbRecord.updatedAt,
    );
  }

  async toPrisma(record: Role): Promise<any> {
    return {
      id: record.id,
      name: record.name,
      arabicName: record.arabicName,
      permissionsIds: record.permissionsIds,
    };
  }
}
