import { Camp } from 'src/modules/camp/domain/camp.entity';
import { Match } from 'src/modules/match/domain/match.entity';
import { Season } from 'src/modules/season/domain/season.entity';
import { Team } from 'src/modules/team/domain/team.entity';
import { TrainingSession } from 'src/modules/training-session/domain/training-session.entity';
import { generateUUID } from 'src/utils/generate-uuid';
import { AttendanceOnUser } from './attendance-on-user.entity';
import { AttendanceQRCode } from './attendance-qr-code.entity';

export class Attendance {
  constructor(
    public readonly teamId: string,
    public readonly id: string = generateUUID(),
    public readonly matchId?: string,
    public readonly trainingSessionId?: string,
    public readonly campId?: string,
    public seasonId?: string,
    public readonly attendanceLocation?: string,
    public readonly date?: Date,
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
    public users?: AttendanceOnUser[],
    public QRCodes?: AttendanceQRCode[],
    public readonly team?: Team,
    public readonly match?: Match,
    public readonly trainingSession?: TrainingSession,
    public readonly camp?: Camp,
    public readonly season?: Season,
  ) {}
}
