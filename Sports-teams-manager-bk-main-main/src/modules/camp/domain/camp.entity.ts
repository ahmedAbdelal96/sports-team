import { Injury } from 'src/modules/injury/domain/injury.entity';
import { Season } from 'src/modules/season/domain/season.entity';
import { Team } from 'src/modules/team/domain/team.entity';
import { generateUUID } from 'src/utils/generate-uuid';

export class Camp {
  constructor(
    public readonly teamId: string,
    public seasonId: string,
    public readonly location: string,
    public readonly startDate: Date,
    public readonly endDate: Date,
    public readonly id: string = generateUUID(),
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
    public readonly team?: Team,
    public readonly season?: Season,
    public name?: string,
    public arabicName?: string,
    public description?: string,
    public documents?: string[],
    public attendances?: any[],
    public injuries?: Injury[],
    public campTrainings?: CampTrainings[],
  ) {}
}

export class CampTrainings {
  constructor(
    public readonly id: string = generateUUID(),
    public readonly campId: string,
    public readonly startDate: Date,
    public readonly duration: number,
    public readonly name?: string,
    public readonly description?: string,
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
    public readonly camp?: Camp,
  ) {}
}
