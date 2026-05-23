import { Club } from 'src/modules/club/domain/club.entity';
import { generateUUID } from 'src/utils/generate-uuid';

export class Hall {
  constructor(
    public readonly name: string,
    public readonly clubId: string,
    public readonly id: string = generateUUID(),
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
    public readonly location?: string,
    public readonly club?: Club,
    public images?: string[],
    //TODO
    public readonly trainingSessions?: any[],
    public matches?: any[],
  ) {}
}
