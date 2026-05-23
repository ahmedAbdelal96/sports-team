import { Season } from 'src/modules/season/domain/season.entity';
import { Team } from 'src/modules/team/domain/team.entity';
import { User } from 'src/modules/user/domain/user.entity';
import { Severity } from 'src/types/severity.types';
import { generateUUID } from 'src/utils/generate-uuid';

export class Injury {
  constructor(
    public readonly userId: string,
    public readonly teamId: string,
    public seasonId: string,
    public readonly fromDate: Date,
    public readonly toDate: Date,
    public readonly severity: Severity,
    public readonly id: string = generateUUID(),
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
    public readonly injuryNumber?: string,
    public readonly reason?: string,
    public readonly treatmentDuration?: string,
    public readonly treatmentCost?: number,
    public readonly matchId?: string,
    public readonly trainingSessionId?: string,
    public readonly fitnessScheduleId?: string,
    public readonly campId?: string,
    public documents?: string[],
    //TODO
    public readonly match?: any,
    public readonly user?: User,
    public readonly team?: Team,
    public readonly season?: Season,
    public readonly trainingSession?: any,
    public readonly fitnessSchedule?: any,
    public readonly camp?: any,
  ) {}
}
