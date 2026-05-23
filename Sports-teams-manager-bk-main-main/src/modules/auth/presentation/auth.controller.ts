import {
  Body,
  Controller,
  HttpCode,
  Patch,
  Post,
  Put,
  Req,
} from '@nestjs/common';
import { Request } from 'express';
import { PermissionsEnum } from 'src/enums/permissions.enum';
import { ChangePasswordUseCase } from 'src/modules/auth/application/change-password.usecase';
import { LoginUseCase } from 'src/modules/auth/application/login.usecase';
import { PermissionsMetaData } from 'src/presentation/decorators/permissions.decorator';
import { IsPublic } from '../../../presentation/decorators/is-public.decorator';
import { UserVM } from '../../user/presentation/UserVM';
import { ChangePasswordByAdminUseCase } from '../application/admin-change-password.usecase';
import { ForgotPasswordUseCase } from '../application/forgot-password.usecase';
import { ResetPasswordUseCase } from '../application/reset-password.usecase';
import {
  ChangePasswordDto,
  ForgotPasswordDto,
  LoginDto,
  ResetPasswordDto,
} from './auth';
@Controller('auth')
export class AuthController {
  constructor(
    private readonly loginUseCase: LoginUseCase,
    private readonly resetPasswordUseCase: ResetPasswordUseCase,
    private readonly changePasswordUseCase: ChangePasswordUseCase,
    private readonly forgotPasswordUseCase: ForgotPasswordUseCase,
    private readonly changePasswordByAdminUseCase: ChangePasswordByAdminUseCase,
  ) {}

  @Post('login')
  @HttpCode(200)
  @IsPublic()
  async login(@Body() dto: LoginDto) {
    const { token, user } = await this.loginUseCase.execute(
      dto.userName,
      dto.password,
    );
    return { token, user: UserVM.toViewModel(user) };
  }

  @Put('change-password')
  @IsPublic()
  async changePassword(@Body() dto: ChangePasswordDto) {
    return await this.changePasswordUseCase.execute(
      dto.userName,
      dto.password,
      dto.newPassword,
    );
  }

  @Post('forgot-password')
  @IsPublic()
  async forgotPassword(@Body() dto: ForgotPasswordDto) {
    return await this.forgotPasswordUseCase.execute(dto.email);
  }

  @Post('reset-password')
  @IsPublic()
  async resetPassword(@Body() dto: ResetPasswordDto) {
    return await this.resetPasswordUseCase.execute(
      dto.id,
      dto.token,
      dto.newPassword,
    );
  }

  @Patch('admin-change-password')
  @PermissionsMetaData(PermissionsEnum.edit_users, PermissionsEnum.create_users)
  async adminChangePassword(@Body() dto: any, @Req() req: Request) {
    return await this.changePasswordByAdminUseCase.execute(
      dto.userId,
      dto.password,
      req.user,
    );
  }
}
