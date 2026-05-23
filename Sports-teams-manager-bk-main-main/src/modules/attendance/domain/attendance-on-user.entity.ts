import { AttendanceStatus } from 'src/enums/attendance-status.enum';
import { User } from 'src/modules/user/domain/user.entity';
import { generateUUID } from 'src/utils/generate-uuid';
import { Attendance } from './attendance.entity';

export class AttendanceOnUser {
  constructor(
    public readonly attendanceId: string,
    public readonly userId: string,
    public readonly status: AttendanceStatus,
    public readonly id: string = generateUUID(),
    public checkInTime?: Date,
    public checkOutTime?: Date,
    public readonly attendance?: Attendance,
    public readonly user?: User,
  ) {}
}
