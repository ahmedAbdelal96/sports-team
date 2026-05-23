import { Expose, plainToClass, Type } from 'class-transformer';
import { UserVM } from 'src/modules/user/presentation/UserVM';
import { AttendanceQRCode } from '../domain/attendance-qr-code.entity';
import { AttendanceVM } from './attendance.view-model';

export class AttendanceQRCodeVM {
  @Expose()
  id: string;

  @Expose()
  @Type(() => UserVM)
  user: UserVM;

  @Expose()
  @Type(() => AttendanceVM)
  attendance: AttendanceVM;

  @Expose()
  checkInQRCode: string;

  @Expose()
  checkOutQRCode: string;

  @Expose()
  checkInUsed: boolean;

  @Expose()
  checkOutUsed: boolean;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  static toViewModel(qrCode: AttendanceQRCode): AttendanceQRCodeVM {
    return plainToClass(AttendanceQRCodeVM, qrCode, {
      excludeExtraneousValues: true,
    });
  }
}
