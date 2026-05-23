import { Module } from '@nestjs/common';
import { SharedModule } from 'src/shared/shared.module';
import { PushNotificationModule } from '../notification/push-notification/push-notification.module';
import { SeasonModule } from '../season/season.module';
import { TeamModule } from '../team/team.module';
import { UserModule } from '../user/user.module';
import { CheckInUseCase } from './application/check-in.usecase';
import { CheckOutUseCase } from './application/check-out.usecase';
import { CreateAttendanceUseCase } from './application/create-attendance.usecase';
import { DeleteAttendanceUseCase } from './application/delete-attendance.usecase';
import { FindAttendancesUseCase } from './application/find-attendances.usecase';
import { FindOneAttendanceUseCase } from './application/find-one-attendance.usecase';
import { UpdateAttendanceStatusUseCase } from './application/update-attendance-status.usecase';
import { ATTENDANCE_REPOSITORY } from './domain/attendance.repository.interface';
import { AttendanceOnUserMapper } from './infrastructure/attendance-on-user.mapper';
import { AttendanceQRCodeMapper } from './infrastructure/attendance-qr-code.mapper';
import { AttendanceMapper } from './infrastructure/attendance.mapper';
import { AttendanceRepository } from './infrastructure/attendance.repository';
import { AttendanceController } from './presentation/attendance.controller';

@Module({
  imports: [
    UserModule,
    TeamModule,
    SeasonModule,
    SharedModule,
    PushNotificationModule,
  ],
  controllers: [AttendanceController],
  providers: [
    AttendanceMapper,
    AttendanceOnUserMapper,
    AttendanceQRCodeMapper,
    CreateAttendanceUseCase,
    FindAttendancesUseCase,
    FindOneAttendanceUseCase,
    UpdateAttendanceStatusUseCase,
    DeleteAttendanceUseCase,
    CheckInUseCase,
    CheckOutUseCase,
    { provide: ATTENDANCE_REPOSITORY, useClass: AttendanceRepository },
  ],
  exports: [ATTENDANCE_REPOSITORY],
})
export class AttendanceModule {}
