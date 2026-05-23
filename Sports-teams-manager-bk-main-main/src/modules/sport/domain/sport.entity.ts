import { Club } from 'src/modules/club/domain/club.entity';
import { Team } from 'src/modules/team/domain/team.entity';
import { generateUUID } from 'src/utils/generate-uuid';

export class Sport {
  constructor(
    public readonly name: string,
    public readonly id: string = generateUUID(),
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
    public logo?: string,
    public readonly arabicName?: string,
    //TODO
    public clubs?: Club[],
    public teams?: Team[],
  ) {}
}
