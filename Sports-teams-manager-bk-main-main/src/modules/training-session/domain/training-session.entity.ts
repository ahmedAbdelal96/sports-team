import { Hall } from 'src/modules/hall/domain/hall.entity';
import { Injury } from 'src/modules/injury/domain/injury.entity';
import { Season } from 'src/modules/season/domain/season.entity';
import { Team } from 'src/modules/team/domain/team.entity';
import { TrainingSessionStatus } from 'src/types/training-session-status.type';
import { generateUUID } from 'src/utils/generate-uuid';

export class TrainingSession {
  constructor(
    public readonly id: string = generateUUID(),
    public readonly startDate: Date,
    public readonly endDate: Date,
    public readonly hallId: string,
    public readonly teamId: string,
    public seasonId: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly name?: string,
    public readonly description?: string,
    public readonly duration?: number,
    public readonly status?: TrainingSessionStatus,
    public readonly hall?: Hall,
    public readonly team?: Team,
    public readonly season?: Season,
    public readonly attendance?: any[],
    public readonly injuries?: Injury[],
  ) {}
}
