import { generateUUID } from 'src/utils/generate-uuid';
import { Role } from '../../roles/domain/roles.entity';

export class Permission {
  constructor(
    public readonly code: String,
    public readonly privateRole: boolean,
    public category: string,
    public name: string,
    public readonly roles: Role[],
    public tooltip?: string,
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
    public readonly id?: string,
  ) {
    if (!this.id) this.id = generateUUID();
  }
}
