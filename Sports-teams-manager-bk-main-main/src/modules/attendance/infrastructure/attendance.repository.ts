import { Injectable } from '@nestjs/common';
import { endOfDay, startOfDay } from 'date-fns';
import { AttendanceStatus } from 'src/enums/attendance-status.enum';
import { PrismaService } from 'src/modules/database/prisma.service';
import { CurrentUser } from 'src/types/current-user.interface';
import { AttendanceOnUser } from '../domain/attendance-on-user.entity';
import { AttendanceQRCode } from '../domain/attendance-qr-code.entity';
import { Attendance } from '../domain/attendance.entity';
import { IAttendanceRepository } from '../domain/attendance.repository.interface';
import { AttendanceOnUserMapper } from './attendance-on-user.mapper';
import { AttendanceQRCodeMapper } from './attendance-qr-code.mapper';
import { AttendanceMapper } from './attendance.mapper';

@Injectable()
export class AttendanceRepository implements IAttendanceRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: AttendanceMapper,
    private readonly qrCodeMapper: AttendanceQRCodeMapper,
    private readonly attendanceOnUserMapper: AttendanceOnUserMapper,
  ) {}

  async create(attendance: Attendance): Promise<Attendance> {
    const created = await this.prisma.attendance.create({
      data: {
        id: attendance.id,
        teamId: attendance.teamId,
        matchId: attendance.matchId,
        trainingSessionId: attendance.trainingSessionId,
        campId: attendance.campId,
        seasonId: attendance.seasonId,
        attendanceLocation: attendance.attendanceLocation,
        date: attendance.date ? new Date(attendance.date) : undefined,
      },
      include: {
        team: true,
        match: true,
        trainingSession: true,
        camp: true,
        season: true,
        users: {
          include: {
            user: true,
          },
        },
        QRCodes: {
          include: {
            user: true,
          },
        },
      },
    });

    return this.mapper.toDomain(created);
  }

  async update(id: string, data: Partial<Attendance>): Promise<Attendance> {
    const updated = await this.prisma.attendance.update({
      where: { id },
      data: {
        teamId: data.teamId,
        matchId: data.matchId,
        trainingSessionId: data.trainingSessionId,
        campId: data.campId,
        seasonId: data.seasonId,
        attendanceLocation: data.attendanceLocation,
      },
      include: {
        team: true,
        match: true,
        trainingSession: true,
        camp: true,
        season: true,
        users: {
          include: {
            user: true,
          },
        },
        QRCodes: {
          include: {
            user: true,
          },
        },
      },
    });

    return this.mapper.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.attendance.delete({
      where: { id },
    });
  }

  async deleteByIds(ids: string[]): Promise<void> {
    await this.prisma.attendance.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async findById(id: string): Promise<Attendance> {
    const attendance = await this.prisma.attendance.findUnique({
      where: { id },
      include: {
        team: true,
        match: true,
        trainingSession: true,
        camp: true,
        season: true,
        users: {
          include: {
            user: true,
          },
        },
        QRCodes: {
          include: {
            user: true,
          },
        },
      },
    });

    if (!attendance) return null;

    return this.mapper.toDomain(attendance);
  }

  async findByIds(ids: string[]): Promise<Attendance[]> {
    const attendances = await this.prisma.attendance.findMany({
      where: {
        id: {
          in: ids,
        },
      },
      include: {
        team: true,
        match: true,
        trainingSession: true,
        camp: true,
        season: true,
        users: {
          include: {
            user: true,
          },
        },
        QRCodes: {
          include: {
            user: true,
          },
        },
      },
    });

    return attendances.map((attendance) => this.mapper.toDomain(attendance));
  }

  async findAll(
    query: any,
    currentUser: CurrentUser,
  ): Promise<{ data: Attendance[]; pageCount: number }> {
    const take = query.take ? Number(query.take) : 10;
    const skip = query.page ? (Number(query.page) - 1) * take : 0;

    const whereCondition: any = {};

    if (query.team && query.team !== 'all-teams') {
      const teamIds = query.team.split('.').map((item: string) => item.trim());
      whereCondition.team = {
        id: {
          in: teamIds,
        },
      };
    } else if (currentUser.teamsIds.length > 0) {
      whereCondition.team = {
        id: {
          in: currentUser.teamsIds,
        },
      };
    }

    if (query.match) {
      const matchIds = query.match
        .split('.')
        .map((item: string) => item.trim());
      whereCondition.match = {
        id: {
          in: matchIds,
        },
      };
    }

    if (query.trainingSession) {
      const trainingSessionIds = query.trainingSession
        .split('.')
        .map((item: string) => item.trim());
      whereCondition.trainingSession = {
        id: {
          in: trainingSessionIds,
        },
      };
    }

    if (query.camp) {
      const campIds = query.camp.split('.').map((item: string) => item.trim());
      whereCondition.camp = {
        id: {
          in: campIds,
        },
      };
    }

    if (query.season) {
      const seasonIds = query.season
        .split('.')
        .map((item: string) => item.trim());

      whereCondition.season = {
        id: {
          in: seasonIds,
        },
      };
    }

    if (query.from && !query.to) {
      whereCondition.OR = [
        {
          date: {
            gte: startOfDay(query.from),
          },
        },
        {
          match: {
            date: {
              gte: startOfDay(query.from),
            },
          },
        },
        {
          trainingSession: {
            startDate: {
              gte: startOfDay(query.from),
            },
          },
        },
        {
          camp: {
            startDate: {
              gte: startOfDay(query.from),
            },
          },
        },
      ];
    } else if (query.to && !query.from) {
      whereCondition.OR = [
        {
          date: {
            lte: endOfDay(query.to),
          },
        },
        {
          match: {
            date: {
              lte: endOfDay(query.to),
            },
          },
        },
        {
          trainingSession: {
            startDate: {
              lte: endOfDay(query.to),
            },
          },
        },
        {
          camp: {
            startDate: {
              lte: endOfDay(query.to),
            },
          },
        },
      ];
    }

    if (query.to && !query.from) {
      whereCondition.date = {
        lte: endOfDay(query.to),
      };
    }

    if (query.from && query.to) {
      whereCondition.OR = [
        {
          date: {
            gte: startOfDay(query.from),
            lte: endOfDay(query.to),
          },
          match: {
            date: {
              gte: startOfDay(query.from),
              lte: endOfDay(query.to),
            },
          },
          trainingSession: {
            startDate: {
              gte: startOfDay(query.from),
              lte: endOfDay(query.to),
            },
          },
          camp: {
            startDate: {
              gte: startOfDay(query.from),
              lte: endOfDay(query.to),
            },
          },
        },
      ];
    }

    if (query.type) {
      const typeList = query.type.split('.');
      whereCondition.OR = [
        ...typeList
          .map((type) => {
            switch (type.trim()) {
              case 'match':
                return { matchId: { not: null } };
              case 'general':
                return {
                  matchId: null,
                  trainingSessionId: null,
                  campId: null,
                };
              case 'camp':
                return { campId: { not: null } };
              case 'trainingSession':
                return { trainingSessionId: { not: null } };
              default:
                return {};
            }
          })
          .filter((condition) => Object.keys(condition).length > 0),
      ];
    }

    const attendances = await this.prisma.attendance.findMany({
      where: whereCondition,
      skip,
      take,
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        team: true,
        match: true,
        trainingSession: true,
        camp: true,
        season: true,
        users: {
          include: {
            user: true,
          },
        },
        QRCodes: {
          include: {
            user: true,
          },
        },
      },
    });

    const count = await this.prisma.attendance.count({
      where: whereCondition,
    });

    const pageCount = Math.ceil(count / take);

    return {
      data: attendances.map((attendance) => this.mapper.toDomain(attendance)),
      pageCount,
    };
  }

  // AttendanceOnUser management
  async createAttendanceOnUser(
    attendanceOnUser: AttendanceOnUser,
  ): Promise<AttendanceOnUser> {
    const created = await this.prisma.attendanceOnUser.create({
      data: {
        id: attendanceOnUser.id,
        attendanceId: attendanceOnUser.attendanceId,
        userId: attendanceOnUser.userId,
        status: attendanceOnUser.status,
        checkInTime: attendanceOnUser.checkInTime,
        checkOutTime: attendanceOnUser.checkOutTime,
      },
      include: {
        user: true,
        attendance: {
          include: {
            team: true,
            match: true,
            trainingSession: true,
            camp: true,
            season: true,
          },
        },
      },
    });

    return this.attendanceOnUserMapper.toDomain(created);
  }

  async updateAttendanceOnUser(
    id: string,
    status: AttendanceStatus,
  ): Promise<AttendanceOnUser> {
    const updated = await this.prisma.attendanceOnUser.update({
      where: { id },
      data: {
        status,
      },
      include: {
        user: true,
        attendance: {
          include: {
            team: true,
            match: true,
            trainingSession: true,
            camp: true,
            season: true,
          },
        },
      },
    });

    return this.attendanceOnUserMapper.toDomain(updated);
  }

  async updateAttendanceOnUserDetails(
    id: string,
    details: {
      status?: AttendanceStatus;
      checkInTime?: Date | null;
      checkOutTime?: Date | null;
    },
  ): Promise<AttendanceOnUser> {
    const updated = await this.prisma.attendanceOnUser.update({
      where: { id },
      data: {
        status: details.status,
        checkInTime: details.checkInTime,
        checkOutTime: details.checkOutTime,
      },
      include: {
        user: true,
        attendance: {
          include: {
            team: true,
            match: true,
            trainingSession: true,
            camp: true,
            season: true,
          },
        },
      },
    });

    return this.attendanceOnUserMapper.toDomain(updated);
  }

  async updateAttendanceOnUserCheckIn(
    id: string,
    checkInTime: Date,
  ): Promise<AttendanceOnUser> {
    const updated = await this.prisma.attendanceOnUser.update({
      where: { id },
      data: {
        status: AttendanceStatus.PRESENT,
        checkInTime,
      },
      include: {
        user: true,
        attendance: {
          include: {
            team: true,
            match: true,
            trainingSession: true,
            camp: true,
            season: true,
          },
        },
      },
    });

    return this.attendanceOnUserMapper.toDomain(updated);
  }

  async updateAttendanceOnUserCheckOut(
    id: string,
    checkOutTime: Date,
  ): Promise<AttendanceOnUser> {
    const updated = await this.prisma.attendanceOnUser.update({
      where: { id },
      data: {
        checkOutTime,
      },
      include: {
        user: true,
        attendance: {
          include: {
            team: true,
            match: true,
            trainingSession: true,
            camp: true,
            season: true,
          },
        },
      },
    });

    return this.attendanceOnUserMapper.toDomain(updated);
  }

  async findAttendanceOnUserById(id: string): Promise<AttendanceOnUser> {
    const attendanceOnUser = await this.prisma.attendanceOnUser.findUnique({
      where: { id },
      include: {
        user: true,
        attendance: {
          include: {
            team: true,
            match: true,
            trainingSession: true,
            camp: true,
            season: true,
          },
        },
      },
    });

    if (!attendanceOnUser) return null;

    return this.attendanceOnUserMapper.toDomain(attendanceOnUser);
  }

  async findAttendanceOnUserByAttendanceAndUserId(
    attendanceId: string,
    userId: string,
  ): Promise<AttendanceOnUser> {
    const attendanceOnUser = await this.prisma.attendanceOnUser.findFirst({
      where: {
        attendanceId,
        userId,
      },
      include: {
        user: true,
        attendance: {
          include: {
            team: true,
            match: true,
            trainingSession: true,
            camp: true,
            season: true,
          },
        },
      },
    });

    if (!attendanceOnUser) return null;

    return this.attendanceOnUserMapper.toDomain(attendanceOnUser);
  }

  // QR Code management
  async createAttendanceQRCode(
    attendanceQRCode: AttendanceQRCode,
  ): Promise<AttendanceQRCode> {
    const created = await this.prisma.attendanceQRCode.create({
      data: {
        id: attendanceQRCode.id,
        userId: attendanceQRCode.userId,
        attendanceId: attendanceQRCode.attendanceId,
        checkInQRCode: attendanceQRCode.checkInQRCode,
        checkOutQRCode: attendanceQRCode.checkOutQRCode,
        checkInUsed: attendanceQRCode.checkInUsed,
        checkOutUsed: attendanceQRCode.checkOutUsed,
      },
      include: {
        user: true,
        attendance: {
          include: {
            team: true,
            match: true,
            trainingSession: true,
            camp: true,
            season: true,
          },
        },
      },
    });

    return this.qrCodeMapper.toDomain(created);
  }

  async updateQRCodeStatus(
    id: string,
    checkInUsed: boolean,
    checkOutUsed: boolean,
  ): Promise<AttendanceQRCode> {
    const updated = await this.prisma.attendanceQRCode.update({
      where: { id },
      data: {
        checkInUsed,
        checkOutUsed,
      },
      include: {
        user: true,
        attendance: {
          include: {
            team: true,
            match: true,
            trainingSession: true,
            camp: true,
            season: true,
          },
        },
      },
    });

    return this.qrCodeMapper.toDomain(updated);
  }

  async findQRCodeByAttendanceAndUserId(
    attendanceId: string,
    userId: string,
  ): Promise<AttendanceQRCode> {
    const qrCode = await this.prisma.attendanceQRCode.findFirst({
      where: {
        attendanceId,
        userId,
      },
      include: {
        user: true,
        attendance: {
          include: {
            team: true,
            match: true,
            trainingSession: true,
            camp: true,
            season: true,
          },
        },
      },
    });

    if (!qrCode) return null;

    return this.qrCodeMapper.toDomain(qrCode);
  }

  async findQRCodeByCheckInCode(
    checkInQRCode: string,
    attendanceId: string,
    userId: string,
  ): Promise<AttendanceQRCode> {
    const qrCode = await this.prisma.attendanceQRCode.findFirst({
      where: {
        checkInQRCode,
        attendanceId,
        userId,
      },
      include: {
        user: true,
        attendance: {
          include: {
            team: true,
            match: true,
            trainingSession: true,
            camp: true,
            season: true,
          },
        },
      },
    });

    if (!qrCode) return null;

    return this.qrCodeMapper.toDomain(qrCode);
  }

  async findQRCodeByCheckOutCode(
    checkOutQRCode: string,
    attendanceId: string,
    userId: string,
  ): Promise<AttendanceQRCode> {
    const qrCode = await this.prisma.attendanceQRCode.findFirst({
      where: {
        checkOutQRCode,
        attendanceId,
        userId,
      },
      include: {
        user: true,
        attendance: {
          include: {
            team: true,
            match: true,
            trainingSession: true,
            camp: true,
            season: true,
          },
        },
      },
    });

    if (!qrCode) return null;

    return this.qrCodeMapper.toDomain(qrCode);
  }

  async findByMatchId(matchId: string): Promise<Attendance> {
    const attendance = await this.prisma.attendance.findFirst({
      where: { matchId },
      include: {
        team: true,
        match: true,
        trainingSession: true,
        camp: true,
        season: true,
        users: {
          include: {
            user: true,
          },
        },
        QRCodes: {
          include: {
            user: true,
          },
        },
      },
    });

    if (!attendance) return null;

    return this.mapper.toDomain(attendance);
  }

  async findByTrainingSessionId(
    trainingSessionId: string,
  ): Promise<Attendance> {
    const attendance = await this.prisma.attendance.findFirst({
      where: { trainingSessionId },
      include: {
        team: true,
        match: true,
        trainingSession: true,
        camp: true,
        season: true,
        users: {
          include: {
            user: true,
          },
        },
        QRCodes: {
          include: {
            user: true,
          },
        },
      },
    });

    if (!attendance) return null;

    return this.mapper.toDomain(attendance);
  }

  async findByCampId(campId: string): Promise<Attendance> {
    const attendance = await this.prisma.attendance.findFirst({
      where: { campId },
      include: {
        team: true,
        match: true,
        trainingSession: true,
        camp: true,
        season: true,
        users: {
          include: {
            user: true,
          },
        },
        QRCodes: {
          include: {
            user: true,
          },
        },
      },
    });

    if (!attendance) return null;

    return this.mapper.toDomain(attendance);
  }
}
