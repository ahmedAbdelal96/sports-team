import { Type } from 'class-transformer';
import { IsEnum, IsOptional } from 'class-validator';
import { AttendanceStatus } from 'src/enums/attendance-status.enum';

export class UpdateAttendanceStatusVM {
  @IsOptional()
  @IsEnum(AttendanceStatus)
  status?: AttendanceStatus;

  @IsOptional()
  @Type(() => Date)
  checkInTime?: Date;

  @IsOptional()
  @Type(() => Date)
  checkOutTime?: Date;
}
