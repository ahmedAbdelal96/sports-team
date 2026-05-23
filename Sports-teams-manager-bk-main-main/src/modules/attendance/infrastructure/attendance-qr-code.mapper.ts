import { Injectable } from '@nestjs/common';
import { AttendanceQRCode } from '@prisma/client';
import { AttendanceQRCode as AttendanceQRCodeDomain } from '../domain/attendance-qr-code.entity';

@Injectable()
export class AttendanceQRCodeMapper {
  toDomain(
    entity: AttendanceQRCode & {
      user?: any;
      attendance?: any;
    },
  ): AttendanceQRCodeDomain {
    if (!entity) return null;

    return new AttendanceQRCodeDomain(
      entity.userId,
      entity.attendanceId,
      entity.checkInQRCode,
      entity.checkOutQRCode,
      entity.id,
      entity.checkInUsed,
      entity.checkOutUsed,
      entity.createdAt,
      entity.updatedAt,
      entity.user,
      entity.attendance,
    );
  }
}
