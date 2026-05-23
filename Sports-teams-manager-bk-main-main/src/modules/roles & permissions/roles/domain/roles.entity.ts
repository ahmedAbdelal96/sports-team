import { generateUUID } from 'src/utils/generate-uuid';
import { User } from '../../../user/domain/user.entity';
import { Permission } from '../../permissions/domain/permissions.entity';

export class Role {
  constructor(
    public name: string,
    public readonly permissionsIds: string[],
    public readonly id: string = generateUUID(),
    public readonly arabicName?: string,
    public readonly users?: User[],
    public readonly permissions?: Permission[],
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
  ) {}
}
