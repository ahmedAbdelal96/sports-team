import { AttendanceStatus } from 'src/enums/attendance-status.enum';
import { CurrentUser } from 'src/types/current-user.interface';
import { AttendanceOnUser } from './attendance-on-user.entity';
import { AttendanceQRCode } from './attendance-qr-code.entity';
import { Attendance } from './attendance.entity';

export interface IAttendanceRepository {
  create(attendance: Attendance): Promise<Attendance>;
  update(id: string, attendance: Partial<Attendance>): Promise<Attendance>;
  delete(id: string): Promise<void>;
  deleteByIds(ids: string[]): Promise<void>;
  findById(id: string): Promise<Attendance>;
  findByIds(ids: string[]): Promise<Attendance[]>;
  findAll(
    query: any,
    currentUser: CurrentUser,
  ): Promise<{ data: Attendance[]; pageCount: number }>;

  // AttendanceOnUser management
  createAttendanceOnUser(
    attendanceOnUser: AttendanceOnUser,
  ): Promise<AttendanceOnUser>;
  updateAttendanceOnUser(
    id: string,
    status: AttendanceStatus,
  ): Promise<AttendanceOnUser>;
  updateAttendanceOnUserDetails(
    id: string,
    details: {
      status?: AttendanceStatus;
      checkInTime?: Date | null;
      checkOutTime?: Date | null;
    },
  ): Promise<AttendanceOnUser>;
  updateAttendanceOnUserCheckIn(
    id: string,
    checkInTime: Date,
  ): Promise<AttendanceOnUser>;
  updateAttendanceOnUserCheckOut(
    id: string,
    checkOutTime: Date,
  ): Promise<AttendanceOnUser>;
  findAttendanceOnUserById(id: string): Promise<AttendanceOnUser>;
  findAttendanceOnUserByAttendanceAndUserId(
    attendanceId: string,
    userId: string,
  ): Promise<AttendanceOnUser>;

  // QR Code management
  createAttendanceQRCode(
    attendanceQRCode: AttendanceQRCode,
  ): Promise<AttendanceQRCode>;
  updateQRCodeStatus(
    id: string,
    checkInUsed: boolean,
    checkOutUsed: boolean,
  ): Promise<AttendanceQRCode>;
  findQRCodeByAttendanceAndUserId(
    attendanceId: string,
    userId: string,
  ): Promise<AttendanceQRCode>;
  findQRCodeByCheckInCode(
    checkInQRCode: string,
    attendanceId: string,
    userId: string,
  ): Promise<AttendanceQRCode>;
  findQRCodeByCheckOutCode(
    checkOutQRCode: string,
    attendanceId: string,
    userId: string,
  ): Promise<AttendanceQRCode>;

  // Check for existing attendance
  findByMatchId(matchId: string): Promise<Attendance>;
  findByTrainingSessionId(trainingSessionId: string): Promise<Attendance>;
  findByCampId(campId: string): Promise<Attendance>;
}

export const ATTENDANCE_REPOSITORY = Symbol('IAttendanceRepository');
