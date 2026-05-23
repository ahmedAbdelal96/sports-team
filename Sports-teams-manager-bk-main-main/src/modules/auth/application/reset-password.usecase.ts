import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
  AUTH_SERVICE,
  IAuthService,
} from 'src/modules/auth/domain/auth.service.interface';
import {
  EMAIL_SERVICE,
  IEmailService,
} from 'src/modules/notification/email/domain/email.service.interface';
import {
  IUserRepository,
  USER_REPOSITORY,
} from 'src/modules/user/domain/user.repository.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';

@Injectable()
export class ResetPasswordUseCase {
  constructor(
    @Inject(AUTH_SERVICE) private readonly authService: IAuthService,
    @Inject(USER_REPOSITORY) private readonly userRepository: IUserRepository,
    @Inject(EMAIL_SERVICE) private readonly emailService: IEmailService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string, token: string, newPassword: string) {
    try {
      const user = await this.userRepository.findById(id);
      if (!user) {
        throw new NotFoundException('User not found');
      }
      await this.authService.validateToken(id, token);
      const hashedPassword = await this.authService.hashPassword(newPassword);
      await this.userRepository.updatePassword(user.id, hashedPassword);
      await this.authService.deleteValidToken(user.id);
      return { message: 'Password changed successfully' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
