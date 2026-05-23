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
 * This use case handles the process when a user scans their personal QR code to check out.
 * Each user receives a unique QR code for check-out that they scan when leaving an event.
 * The QR code can only be used once for check-out, and the user must have already checked in.
 */
@Injectable()
export class CheckOutUseCase {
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
      await this.attendanceRepository.findQRCodeByCheckOutCode(
        qrCode,
        attendanceId,
        currentUser.id,
      );

    if (!qrCodeRecord) {
      throw new NotFoundException('QR code not found');
    }

    if (qrCodeRecord.checkOutUsed) {
      throw new BadRequestException(
        'This QR code has already been used for check-out',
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

    if (!attendanceOnUser.checkInTime) {
      throw new BadRequestException('You must check in before checking out');
    }

    // Check if user is already checked out
    if (attendanceOnUser.checkOutTime) {
      throw new BadRequestException('You are already checked out');
    }

    const user = await this.userRepository.findById(attendanceOnUser.userId);

    this.pushNotificationService.sendToDevice({
      title: 'تم الخروج من الحضور',
      body: `تم الخروج من الحضور لمعرفة التفاصيل اضغط هنا`,
      FCMToken: user.FCMToken,
      data: `/attendance?id=${attendanceOnUser.id}`,
      readOrNot: false,
      eventDate: attendanceOnUser.attendance.createdAt,
    });

    // Update the QR code to mark it as used
    await this.attendanceRepository.updateQRCodeStatus(
      qrCodeRecord.id,
      qrCodeRecord.checkInUsed, // keep existing checkInUsed value
      true, // checkOutUsed
    );

    // Update the attendance record with check-out time
    return await this.attendanceRepository.updateAttendanceOnUserCheckOut(
      attendanceOnUser.id,
      new Date(),
    );
  }
}
