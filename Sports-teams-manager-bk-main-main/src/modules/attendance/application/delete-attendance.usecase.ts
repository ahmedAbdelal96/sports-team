import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
  IPushNotificationService,
  PUSH_NOTIFICATION_SERVICE,
} from 'src/modules/notification/push-notification/domain/push-notification.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  ATTENDANCE_REPOSITORY,
  IAttendanceRepository,
} from '../domain/attendance.repository.interface';

@Injectable()
export class DeleteAttendanceUseCase {
  constructor(
    @Inject(ATTENDANCE_REPOSITORY)
    private readonly attendanceRepository: IAttendanceRepository,
    private readonly logger: SharedLoggerService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(ids: string[], currentUser: CurrentUser) {
    try {
      const attendances = await this.attendanceRepository.findByIds(ids);
      if (!attendances || attendances.length === 0) {
        throw new NotFoundException('Attendances not found');
      }

      // Delete the attendance records
      await this.attendanceRepository.deleteByIds(ids);

      attendances.map((attendance) => {
        this.pushNotificationService.sendToTopic({
          title: 'تم حذف حضور',
          body: `تم حذف حضور سابق لك لمعرفة التفاصيل اضغط هنا`,
          topic: attendance.teamId,
          data: `/attendance?id=${attendance.id}`,
          readOrNot: false,
          eventDate: attendance.createdAt,
        });
      });

      return { message: 'Attendances deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
