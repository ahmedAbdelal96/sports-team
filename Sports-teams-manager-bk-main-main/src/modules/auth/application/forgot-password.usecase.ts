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
export class ForgotPasswordUseCase {
  constructor(
    @Inject(AUTH_SERVICE) private readonly authService: IAuthService,
    @Inject(USER_REPOSITORY) private readonly userRepository: IUserRepository,
    @Inject(EMAIL_SERVICE) private readonly emailService: IEmailService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(email: string) {
    try {
      const user = await this.userRepository.findByEmail(
        email.toLocaleLowerCase(),
      );
      if (!user) throw new NotFoundException('Invalid Email');
      await this.authService.deleteValidToken(user.id);
      const token = await this.authService.generateToken(user.id);
      await this.emailService.sendForgotPasswordEmail(
        user.email,
        token,
        user.id,
      );
      return { message: 'Email sent successfully' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
