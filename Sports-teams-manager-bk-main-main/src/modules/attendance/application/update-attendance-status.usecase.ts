import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { AttendanceStatus } from 'src/enums/attendance-status.enum';
import {
  IPushNotificationService,
  PUSH_NOTIFICATION_SERVICE,
} from 'src/modules/notification/push-notification/domain/push-notification.service.interface';
import {
  IUserRepository,
  USER_REPOSITORY,
} from 'src/modules/user/domain/user.repository.interface';
import { AttendanceOnUser } from '../domain/attendance-on-user.entity';
import {
  ATTENDANCE_REPOSITORY,
  IAttendanceRepository,
} from '../domain/attendance.repository.interface';

/**
 * This use case allows administrators to update attendance records with complete details.
 * Admins can update the attendance status, check-in time, and check-out time for users.
 */
@Injectable()
export class UpdateAttendanceStatusUseCase {
  constructor(
    @Inject(ATTENDANCE_REPOSITORY)
    private readonly attendanceRepository: IAttendanceRepository,
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(
    id: string,
    details: {
      status?: AttendanceStatus;
      checkInTime?: Date | null;
      checkOutTime?: Date | null;
    },
  ): Promise<AttendanceOnUser> {
    const attendanceOnUser =
      await this.attendanceRepository.findAttendanceOnUserById(id);

    if (!attendanceOnUser) {
      throw new NotFoundException(`Attendance record with ID ${id} not found`);
    }

    // If only status is provided, use the simpler method
    if (details.status && !details.checkInTime && !details.checkOutTime) {
      return await this.attendanceRepository.updateAttendanceOnUser(
        id,
        details.status,
      );
    }

    const user = await this.userRepository.findById(attendanceOnUser.userId);

    this.pushNotificationService.sendToDevice({
      title: 'تم تعديل حضور جديد',
      body: `تم تعديل حالة الحضور للك إلي ${details.status} لمعرفة التفاصيل اضغط هنا`,
      FCMToken: user.FCMToken,
      data: `/attendance?id=${attendanceOnUser.id}`,
      readOrNot: false,
      eventDate: attendanceOnUser.attendance.createdAt,
    });

    // Otherwise, update all the provided details
    return await this.attendanceRepository.updateAttendanceOnUserDetails(
      id,
      details,
    );
  }
}
