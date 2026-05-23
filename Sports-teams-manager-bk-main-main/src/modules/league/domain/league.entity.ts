import { Match } from 'src/modules/match/domain/match.entity';
import { Season } from 'src/modules/season/domain/season.entity';
import { Team } from 'src/modules/team/domain/team.entity';
import { generateUUID } from 'src/utils/generate-uuid';

export class League {
  constructor(
    public readonly id: string = generateUUID(),
    public readonly teamId: string,
    public seasonId: string,
    public readonly name: string,
    public readonly arabicName: string,
    public readonly startDate: Date,
    public readonly endDate: Date,
    public readonly location: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly team?: Team,
    public readonly season?: Season,
    public readonly matches?: Match[],
  ) {}
}
