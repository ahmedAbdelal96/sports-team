import { Inject, Injectable } from '@nestjs/common';
import { CurrentUser } from 'src/types/current-user.interface';
import { Attendance } from '../domain/attendance.entity';
import {
  ATTENDANCE_REPOSITORY,
  IAttendanceRepository,
} from '../domain/attendance.repository.interface';

@Injectable()
export class FindAttendancesUseCase {
  constructor(
    @Inject(ATTENDANCE_REPOSITORY)
    private readonly attendanceRepository: IAttendanceRepository,
  ) {}

  async execute(
    query: any,
    currentUser: CurrentUser,
  ): Promise<{ data: Attendance[]; pageCount: number }> {
    return await this.attendanceRepository.findAll(query, currentUser);
  }
}
