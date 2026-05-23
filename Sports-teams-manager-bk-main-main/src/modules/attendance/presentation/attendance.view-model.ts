import { Expose, plainToClass, Type } from 'class-transformer';
import { CampVM } from 'src/modules/camp/presentation/campVM';
import { MatchVM } from 'src/modules/match/presentation/MatchVM';
import { SeasonVM } from 'src/modules/season/presentation/SeasonVM';
import { TeamVM } from 'src/modules/team/presentation/TeamVM';
import { TrainingSessionVM } from 'src/modules/training-session/presentation/TrainingSessionVM';
import { Attendance } from '../domain/attendance.entity';
import { AttendanceOnUserVM } from './attendance-on-user.view-model';
import { AttendanceQRCodeVM } from './attendance-qr-code.view-model';

export class AttendanceVM {
  @Expose()
  id: string;

  @Expose()
  @Type(() => TeamVM)
  team: TeamVM;

  @Expose()
  @Type(() => MatchVM)
  match?: MatchVM;

  @Expose()
  @Type(() => TrainingSessionVM)
  trainingSession?: TrainingSessionVM;

  @Expose()
  @Type(() => CampVM)
  camp?: CampVM;

  @Expose()
  @Type(() => SeasonVM)
  season?: SeasonVM;

  @Expose()
  attendanceLocation?: string;

  @Expose()
  @Type(() => AttendanceOnUserVM)
  users: AttendanceOnUserVM[];

  @Expose()
  @Type(() => AttendanceQRCodeVM)
  QRCodes: AttendanceQRCodeVM[];

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  @Expose()
  date: Date;

  static toViewModel(attendance: Attendance): AttendanceVM {
    return plainToClass(AttendanceVM, attendance, {
      excludeExtraneousValues: true,
    });
  }
}
