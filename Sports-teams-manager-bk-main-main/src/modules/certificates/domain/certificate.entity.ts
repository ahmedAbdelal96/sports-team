import { User } from 'src/modules/user/domain/user.entity';
import { generateUUID } from 'src/utils/generate-uuid';

export class Certificate {
  constructor(
    public readonly name: string,
    public readonly userId: string,
    public readonly id: string = generateUUID(),
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
    public readonly details?: string,
    public documents?: string[],
    public readonly User?: User,
  ) {}
}
