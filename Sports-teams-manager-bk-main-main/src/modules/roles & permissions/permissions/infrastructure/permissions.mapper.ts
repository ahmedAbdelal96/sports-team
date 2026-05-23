import { Injectable } from '@nestjs/common';
import { Permission } from 'src/modules/roles & permissions/permissions/domain/permissions.entity';
import { BaseMapper } from '../../../../abstract/base.mapper';

@Injectable()
export class PermissionMapper implements BaseMapper<any, Permission> {
  async toDomain(dbRecord: any): Promise<Permission | null> {
    if (!dbRecord) {
      return null;
    }
    return new Permission(
      dbRecord.code,
      dbRecord.privateRole,
      dbRecord.category,
      dbRecord.name,
      dbRecord.roles,
      dbRecord.tooltip,
      dbRecord.createdAt,
      dbRecord.updatedAt,
      dbRecord.id,
    );
  }

  async toPrisma(record: Permission): Promise<any> {
    return {
      id: record.id,
      code: record.code,
      privateRole: record.privateRole,
      name: record.name,
      category: record.category,
      tooltip: record.tooltip,
    };
  }
}
