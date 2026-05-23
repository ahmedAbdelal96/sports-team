import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  IPushNotificationService,
  PUSH_NOTIFICATION_SERVICE,
} from 'src/modules/notification/push-notification/domain/push-notification.service.interface';
import {
  IUserRepository,
  USER_REPOSITORY,
} from 'src/modules/user/domain/user.repository.interface';
import { CurrentUser } from 'src/types/current-user.interface';
import { AttendanceOnUser } from '../domain/attendance-on-user.entity';
import {
  ATTENDANCE_REPOSITORY,
  IAttendanceRepository,
} from '../domain/attendance.repository.interface';

/**
 * This use case handles the process when a user scans their personal QR code to check in.
 * Each user receives a unique QR code for each attendance event, which they scan upon arrival.
 * The QR code can only be used once for check-in.
 */
@Injectable()
export class CheckInUseCase {
  constructor(
    @Inject(ATTENDANCE_REPOSITORY)
    private readonly attendanceRepository: IAttendanceRepository,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(
    qrCode: string,
    attendanceId: string,
    currentUser: CurrentUser,
  ): Promise<AttendanceOnUser> {
    // Find QR code in database
    const qrCodeRecord =
      await this.attendanceRepository.findQRCodeByCheckInCode(
        qrCode,
        attendanceId,
        currentUser.id,
      );

    if (!qrCodeRecord) {
      throw new NotFoundException('QR code not found');
    }

    if (qrCodeRecord.checkInUsed) {
      throw new BadRequestException(
        'This QR code has already been used for check-in',
      );
    }

    // Find the attendance record for this user
    const attendanceOnUser =
      await this.attendanceRepository.findAttendanceOnUserByAttendanceAndUserId(
        qrCodeRecord.attendanceId,
        qrCodeRecord.userId,
      );

    if (!attendanceOnUser) {
      throw new NotFoundException('Attendance record not found');
    }

    // Check if user is already checked in
    if (attendanceOnUser.checkInTime) {
      throw new BadRequestException('You are already checked in');
    }

    const user = await this.userRepository.findById(attendanceOnUser.userId);

    this.pushNotificationService.sendToDevice({
      title: 'تم الإنضمام إلى الحضور',
      body: `تم الإنضمام إلى الحضور لمعرفة التفاصيل اضغط هنا`,
      FCMToken: user.FCMToken,
      data: `/attendance?id=${attendanceOnUser.id}`,
      readOrNot: false,
      eventDate: attendanceOnUser.attendance.createdAt,
    });

    // Update the QR code to mark it as used
    await this.attendanceRepository.updateQRCodeStatus(
      qrCodeRecord.id,
      true, // checkInUsed
      qrCodeRecord.checkOutUsed, // keep existing checkOutUsed value
    );

    // Update the attendance record with check-in time and mark as PRESENT
    return await this.attendanceRepository.updateAttendanceOnUserCheckIn(
      attendanceOnUser.id,
      new Date(),
    );
  }
}
