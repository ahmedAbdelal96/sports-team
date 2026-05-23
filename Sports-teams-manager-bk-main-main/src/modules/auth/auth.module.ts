import { forwardRef, Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';
import {
  CONFIG_SERVICE,
  IConfigService,
} from 'src/config/config.service.interface';
import { ChangePasswordUseCase } from 'src/modules/auth/application/change-password.usecase';
import { ForgotPasswordUseCase } from 'src/modules/auth/application/forgot-password.usecase';
import { LoginUseCase } from 'src/modules/auth/application/login.usecase';
import { ResetPasswordUseCase } from 'src/modules/auth/application/reset-password.usecase';
import { AUTH_SERVICE } from 'src/modules/auth/domain/auth.service.interface';
import { AuthController } from 'src/modules/auth/presentation/auth.controller';
import { JwtAuthGuard } from 'src/presentation/guards/jwt-auth.guard';
import { PermissionsGuard } from 'src/presentation/guards/permissions.guard';
import { JwtStrategy } from 'src/presentation/strategies/jwt.strategy';
import { AppConfigModule } from '../../config/config.module';
import { NotificationModule } from '../notification/notification.module';
import { UserModule } from '../user/user.module';
import { ChangePasswordByAdminUseCase } from './application/admin-change-password.usecase';
import { JwtAuthService } from './infrastructure/jwt-auth.service';
@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [AppConfigModule],
      useFactory: async (configService: IConfigService) => ({
        secret: configService.getJWTAccessSecret(),
        signOptions: { expiresIn: configService.getJWTExpireTime() as any },
      }),
      inject: [CONFIG_SERVICE],
    }),
    AppConfigModule,
    forwardRef(() => UserModule),
    NotificationModule,
  ],
  controllers: [AuthController],
  providers: [
    { provide: AUTH_SERVICE, useClass: JwtAuthService },
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: PermissionsGuard },
    LoginUseCase,
    ChangePasswordByAdminUseCase,
    ChangePasswordUseCase,
    ForgotPasswordUseCase,
    ResetPasswordUseCase,
    JwtStrategy,
    JwtAuthGuard,
  ],
  exports: [JwtAuthGuard, AUTH_SERVICE],
})
export class AuthModule {}
