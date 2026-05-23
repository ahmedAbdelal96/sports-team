import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import {
  AUTH_SERVICE,
  IAuthService,
} from 'src/modules/auth/domain/auth.service.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';

@Injectable()
export class LoginUseCase {
  constructor(
    @Inject(AUTH_SERVICE) private readonly authService: IAuthService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(userName: string, password: string) {
    try {
      const user = await this.authService.validateUser(userName, password);
      if (!user) throw new UnauthorizedException('Invalid credentials');
      if (user.tempPassword) {
        throw new UnauthorizedException(
          'Please Change Your Password to Continue',
        );
      }
      return await this.authService.login(user);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
