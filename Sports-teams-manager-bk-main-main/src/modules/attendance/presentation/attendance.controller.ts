import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  Req,
} from '@nestjs/common';
import { Request } from 'express';
import { PermissionsEnum } from 'src/enums/permissions.enum';
import { PermissionsMetaData } from 'src/presentation/decorators/permissions.decorator';
import { CheckInUseCase } from '../application/check-in.usecase';
import { CheckOutUseCase } from '../application/check-out.usecase';
import { CreateAttendanceUseCase } from '../application/create-attendance.usecase';
import { DeleteAttendanceUseCase } from '../application/delete-attendance.usecase';
import { FindAttendancesUseCase } from '../application/find-attendances.usecase';
import { FindOneAttendanceUseCase } from '../application/find-one-attendance.usecase';
import { UpdateAttendanceStatusUseCase } from '../application/update-attendance-status.usecase';
import { Attendance } from '../domain/attendance.entity';
import { AttendanceOnUserVM } from './attendance-on-user.view-model';
import { AttendanceVM } from './attendance.view-model';
import { CreateAttendanceVM } from './createAttendanceVM';
import { UpdateAttendanceStatusVM } from './updateAttendanceStatusVM';

@Controller('attendances')
export class AttendanceController {
  constructor(
    private readonly createAttendanceUseCase: CreateAttendanceUseCase,
    private readonly findAttendancesUseCase: FindAttendancesUseCase,
    private readonly findOneAttendanceUseCase: FindOneAttendanceUseCase,
    private readonly updateAttendanceStatusUseCase: UpdateAttendanceStatusUseCase,
    private readonly deleteAttendanceUseCase: DeleteAttendanceUseCase,
    private readonly checkInUseCase: CheckInUseCase,
    private readonly checkOutUseCase: CheckOutUseCase,
  ) {}

  @Post()
  @PermissionsMetaData(PermissionsEnum.create_attendance)
  async create(@Body() body: CreateAttendanceVM): Promise<AttendanceVM> {
    // Convert view model to domain model
    const attendance = new Attendance(
      body.teamId,
      undefined,
      body.matchId,
      body.trainingSessionId,
      body.campId,
      body.seasonId,
      body.attendanceLocation,
      body.date,
    );

    // When an attendance record is created, all users in the team will be automatically
    // added with ABSENT status by default in the CreateAttendanceUseCase
    const createdAttendance =
      await this.createAttendanceUseCase.execute(attendance);
    return AttendanceVM.toViewModel(createdAttendance);
  }

  @Get()
  async findAll(@Query() query: any, @Req() request: Request) {
    const { data, pageCount } = await this.findAttendancesUseCase.execute(
      query,
      request.user,
    );

    return {
      data: data.map((attendance) => AttendanceVM.toViewModel(attendance)),
      pageCount,
    };
  }

  @Get(':id')
  @PermissionsMetaData(PermissionsEnum.view_attendance)
  async findOne(@Param('id') id: string): Promise<AttendanceVM> {
    const attendance = await this.findOneAttendanceUseCase.execute(id);
    return AttendanceVM.toViewModel(attendance);
  }

  @Put(':id/users/:userId')
  @PermissionsMetaData(PermissionsEnum.edit_attendance)
  async updateStatus(
    @Param('id') id: string,
    @Param('userId') userId: string,
    @Body() body: UpdateAttendanceStatusVM,
  ): Promise<AttendanceOnUserVM> {
    // Admin manually updates a user's attendance details (status, checkInTime, checkOutTime)
    const attendance = await this.findOneAttendanceUseCase.execute(id);
    const attendanceOnUser = attendance.users.find(
      (user) => user.userId === userId,
    );

    if (!attendanceOnUser) {
      throw new Error('User attendance record not found');
    }

    // Update attendance details with all provided fields
    const updatedAttendanceOnUser =
      await this.updateAttendanceStatusUseCase.execute(attendanceOnUser.id, {
        status: body.status,
        checkInTime: body.checkInTime,
        checkOutTime: body.checkOutTime,
      });

    return AttendanceOnUserVM.toViewModel(updatedAttendanceOnUser);
  }

  // QR-code based check-in for users themselves to scan
  @Post('check-in')
  async checkIn(
    @Body() body: { qrCode: string; attendanceId: string },
    @Req() request: Request,
  ): Promise<AttendanceOnUserVM> {
    // Users scan their personal QR code to check in
    const attendanceOnUser = await this.checkInUseCase.execute(
      body.qrCode,
      body.attendanceId,
      request.user,
    );
    return AttendanceOnUserVM.toViewModel(attendanceOnUser);
  }

  // QR-code based check-out for users themselves to scan
  @Post('check-out')
  async checkOut(
    @Body() body: { qrCode: string; attendanceId: string },
    @Req() request: Request,
  ): Promise<AttendanceOnUserVM> {
    // Users scan their personal QR code to check out
    const attendanceOnUser = await this.checkOutUseCase.execute(
      body.qrCode,
      body.attendanceId,
      request.user,
    );
    return AttendanceOnUserVM.toViewModel(attendanceOnUser);
  }

  @Delete()
  @PermissionsMetaData(PermissionsEnum.delete_attendance)
  async remove(@Query('ids') ids: string, @Req() request: Request) {
    const idArray = ids.split(',');
    return await this.deleteAttendanceUseCase.execute(idArray, request.user);
  }
}
