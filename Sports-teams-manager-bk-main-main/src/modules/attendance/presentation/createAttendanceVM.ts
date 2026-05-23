import { PartialType } from '@nestjs/swagger';
import { IsEmpty, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateAttendanceVM {
  @IsNotEmpty()
  @IsString()
  teamId: string;

  @IsOptional()
  @IsString()
  matchId?: string;

  @IsOptional()
  @IsString()
  trainingSessionId?: string;

  @IsOptional()
  @IsString()
  campId?: string;

  @IsEmpty()
  seasonId: string;

  @IsOptional()
  @IsString()
  attendanceLocation?: string;

  @IsOptional()
  date?: Date;
}

export class UpdateAttendanceVM extends PartialType(CreateAttendanceVM) {}
