import { Injectable } from '@nestjs/common';
import { Attendance } from '@prisma/client';
import { Attendance as AttendanceDomain } from '../domain/attendance.entity';
import { AttendanceOnUserMapper } from './attendance-on-user.mapper';
import { AttendanceQRCodeMapper } from './attendance-qr-code.mapper';

@Injectable()
export class AttendanceMapper {
  constructor(
    private readonly attendanceOnUserMapper: AttendanceOnUserMapper,
    private readonly qrCodeMapper: AttendanceQRCodeMapper,
  ) {}

  toDomain(
    entity: Attendance & {
      users?: any[];
      QRCodes?: any[];
      team?: any;
      match?: any;
      trainingSession?: any;
      camp?: any;
      season?: any;
    },
  ): AttendanceDomain {
    if (!entity) return null;

    return new AttendanceDomain(
      entity.teamId,
      entity.id,
      entity.matchId,
      entity.trainingSessionId,
      entity.campId,
      entity.seasonId,
      entity.attendanceLocation,
      entity.date,
      entity.createdAt,
      entity.updatedAt,
      entity.users?.map((user) => this.attendanceOnUserMapper.toDomain(user)),
      entity.QRCodes?.map((qrCode) => this.qrCodeMapper.toDomain(qrCode)),
      entity.team,
      entity.match,
      entity.trainingSession,
      entity.camp,
      entity.season,
    );
  }
}
