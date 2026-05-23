import { User } from 'src/modules/user/domain/user.entity';
import { generateUUID } from 'src/utils/generate-uuid';
import { Attendance } from './attendance.entity';

export class AttendanceQRCode {
  constructor(
    public readonly userId: string,
    public readonly attendanceId: string,
    public readonly checkInQRCode: string,
    public readonly checkOutQRCode: string,
    public readonly id: string = generateUUID(),
    public checkInUsed: boolean = false,
    public checkOutUsed: boolean = false,
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
    public readonly user?: User,
    public readonly attendance?: Attendance,
  ) {}
}
