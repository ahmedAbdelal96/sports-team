import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { AttendanceStatus } from 'src/enums/attendance-status.enum';
import {
  IPushNotificationService,
  PUSH_NOTIFICATION_SERVICE,
} from 'src/modules/notification/push-notification/domain/push-notification.service.interface';
import {
  ISeasonRepository,
  SEASON_REPOSITORY,
} from 'src/modules/season/domain/season.repository.interface';
import { User } from 'src/modules/user/domain/user.entity';
import {
  IUserRepository,
  USER_REPOSITORY,
} from 'src/modules/user/domain/user.repository.interface';
import { generateQRCode } from 'src/utils/generate-qrcode';
import { AttendanceOnUser } from '../domain/attendance-on-user.entity';
import { AttendanceQRCode } from '../domain/attendance-qr-code.entity';
import { Attendance } from '../domain/attendance.entity';
import {
  ATTENDANCE_REPOSITORY,
  IAttendanceRepository,
} from '../domain/attendance.repository.interface';

@Injectable()
export class CreateAttendanceUseCase {
  constructor(
    @Inject(ATTENDANCE_REPOSITORY)
    private readonly attendanceRepository: IAttendanceRepository,
    @Inject(SEASON_REPOSITORY)
    private readonly seasonRepository: ISeasonRepository,
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(attendance: Attendance): Promise<Attendance> {
    const season = await this.seasonRepository.findCurrentSeason();
    if (!season) {
      throw new NotFoundException('Season not found');
    }

    // Check if attendance already exists for this match, training session, or camp
    let existingAttendance: Attendance = null;

    if (attendance.matchId) {
      existingAttendance = await this.attendanceRepository.findByMatchId(
        attendance.matchId,
      );
      if (existingAttendance) {
        throw new BadRequestException(
          'Attendance for this match already exists',
        );
      }
    }

    if (attendance.trainingSessionId) {
      existingAttendance =
        await this.attendanceRepository.findByTrainingSessionId(
          attendance.trainingSessionId,
        );
      if (existingAttendance) {
        throw new BadRequestException(
          'Attendance for this training session already exists',
        );
      }
    }

    if (attendance.campId) {
      existingAttendance = await this.attendanceRepository.findByCampId(
        attendance.campId,
      );
      if (existingAttendance) {
        throw new BadRequestException(
          'Attendance for this camp already exists',
        );
      }
    }

    attendance.seasonId = season.id;

    // Create the attendance record
    const createdAttendance =
      await this.attendanceRepository.create(attendance);

    // Get all users in the team
    const teamUsers = await this.userRepository.findUsersByTeamId(
      attendance.teamId,
    );

    // Create attendance records and QR codes for each user
    await Promise.all(
      teamUsers.map(async (user: User) => {
        // Create QR codes for check-in and check-out
        const checkInQRCode = await generateQRCode();
        const checkOutQRCode = await generateQRCode();

        // Create QR code record
        const qrCode = new AttendanceQRCode(
          user.id,
          createdAttendance.id,
          checkInQRCode,
          checkOutQRCode,
        );
        await this.attendanceRepository.createAttendanceQRCode(qrCode);

        // Create user attendance record - default to ABSENT status
        const attendanceOnUser = new AttendanceOnUser(
          createdAttendance.id,
          user.id,
          AttendanceStatus.ABSENT,
        );
        await this.attendanceRepository.createAttendanceOnUser(
          attendanceOnUser,
        );
      }),
    );

    // Fetch the full attendance record with all related data
    const foundAttendance = await this.attendanceRepository.findById(
      createdAttendance.id,
    );

    if (foundAttendance) {
      this.pushNotificationService.sendToTopic({
        title: 'تم إنشاء حضور جديد',
        body: `تم إنشاء حضور جديد لك لمعرفة التفاصيل اضغط هنا`,
        topic: foundAttendance.teamId,
        data: `/attendance?id=${foundAttendance.id}`,
        readOrNot: false,
        eventDate: foundAttendance.createdAt,
      });
    }

    return foundAttendance;
  }
}
