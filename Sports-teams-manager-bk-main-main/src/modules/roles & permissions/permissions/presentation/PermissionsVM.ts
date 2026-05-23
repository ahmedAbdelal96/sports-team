import { Expose, plainToClass } from 'class-transformer';
import { Permission } from 'src/modules/roles & permissions/permissions/domain/permissions.entity';

export class PermissionsVM {
  @Expose()
  id: string;

  @Expose()
  code: string;

  @Expose()
  category: string;

  @Expose()
  name: string;

  @Expose()
  tooltip: string;

  @Expose()
  privateRole: boolean;

  static toViewModel(permission: Permission): PermissionsVM {
    return plainToClass(PermissionsVM, permission, {
      excludeExtraneousValues: true,
    });
  }
}
