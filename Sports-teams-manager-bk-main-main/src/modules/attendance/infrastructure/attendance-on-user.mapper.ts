import { Injectable } from '@nestjs/common';
import { AttendanceOnUser } from '@prisma/client';
import { AttendanceStatus } from 'src/enums/attendance-status.enum';
import { AttendanceOnUser as AttendanceOnUserDomain } from '../domain/attendance-on-user.entity';

@Injectable()
export class AttendanceOnUserMapper {
  toDomain(
    entity: AttendanceOnUser & {
      user?: any;
      attendance?: any;
    },
  ): AttendanceOnUserDomain {
    if (!entity) return null;

    return new AttendanceOnUserDomain(
      entity.attendanceId,
      entity.userId,
      entity.status as AttendanceStatus,
      entity.id,
      entity.checkInTime,
      entity.checkOutTime,
      entity.attendance,
      entity.user,
    );
  }
}
