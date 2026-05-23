import { Expose, plainToClass, Type } from 'class-transformer';
import { UserVM } from 'src/modules/user/presentation/UserVM';
import { AttendanceOnUser } from '../domain/attendance-on-user.entity';
import { AttendanceVM } from './attendance.view-model';

export class AttendanceOnUserVM {
  @Expose()
  id: string;

  @Expose()
  @Type(() => AttendanceVM)
  attendance: AttendanceVM;

  @Expose()
  @Type(() => UserVM)
  user: UserVM;

  @Expose()
  status: string;

  @Expose()
  checkInTime?: Date;

  @Expose()
  checkOutTime?: Date;

  static toViewModel(attendanceOnUser: AttendanceOnUser): AttendanceOnUserVM {
    return plainToClass(AttendanceOnUserVM, attendanceOnUser, {
      excludeExtraneousValues: true,
    });
  }
}
