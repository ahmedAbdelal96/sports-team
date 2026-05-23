import { Season } from 'src/modules/season/domain/season.entity';
import { Team } from 'src/modules/team/domain/team.entity';
import { generateUUID } from 'src/utils/generate-uuid';

export class TimeTable {
  constructor(
    public readonly teamId: string,
    public seasonId: string,
    public readonly name: string,
    public readonly description: string,
    public readonly startDate: Date,
    public readonly id: string = generateUUID(),
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
    public readonly team?: Team,
    public readonly season?: Season,
    public documents?: string[],
  ) {}
}
