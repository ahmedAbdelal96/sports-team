import { Expose, plainToClass, Type } from 'class-transformer';
import { Role } from 'src/modules/roles & permissions/roles/domain/roles.entity';
import { UserVM } from '../../../user/presentation/UserVM';
import { PermissionsVM } from '../../permissions/presentation/PermissionsVM';

export class RoleVM {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  arabicName: string;

  @Expose()
  @Type(() => UserVM)
  users: UserVM[];

  @Expose()
  permissions: PermissionsVM[];

  @Expose()
  createdAt?: Date;

  @Expose()
  updatedAt?: Date;

  static toViewModel(role: Role): RoleVM {
    return plainToClass(RoleVM, role, {
      excludeExtraneousValues: true,
    });
  }
}
