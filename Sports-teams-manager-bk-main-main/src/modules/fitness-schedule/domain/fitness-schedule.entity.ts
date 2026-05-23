import { Season } from 'src/modules/season/domain/season.entity';
import { Team } from 'src/modules/team/domain/team.entity';
import { User } from 'src/modules/user/domain/user.entity';
import { WeekDays } from 'src/types/week-days';
import { generateUUID } from 'src/utils/generate-uuid';

export class FitnessSchedule {
  constructor(
    public readonly name: string,
    public readonly description: string,
    public readonly userId: string,
    public readonly teamId: string,
    public seasonId: string,
    public readonly startDate: Date,
    public readonly endDate: Date,
    public readonly weekDays: WeekDays[],
    public readonly id: string = generateUUID(),
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
    public documents?: string[],
    public readonly user?: User,
    public readonly team?: Team,
    public readonly season?: Season,
    public readonly injuries?: any[],
  ) {}
}
