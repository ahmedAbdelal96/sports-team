import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Attendance } from '../domain/attendance.entity';
import {
  ATTENDANCE_REPOSITORY,
  IAttendanceRepository,
} from '../domain/attendance.repository.interface';

@Injectable()
export class FindOneAttendanceUseCase {
  constructor(
    @Inject(ATTENDANCE_REPOSITORY)
    private readonly attendanceRepository: IAttendanceRepository,
  ) {}

  async execute(id: string): Promise<Attendance> {
    const attendance = await this.attendanceRepository.findById(id);

    if (!attendance) {
      throw new NotFoundException(`Attendance with ID ${id} not found`);
    }

    return attendance;
  }
}
