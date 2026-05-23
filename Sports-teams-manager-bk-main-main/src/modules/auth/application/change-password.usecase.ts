import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import {
  AUTH_SERVICE,
  IAuthService,
} from 'src/modules/auth/domain/auth.service.interface';
import {
  IUserRepository,
  USER_REPOSITORY,
} from 'src/modules/user/domain/user.repository.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';

@Injectable()
export class ChangePasswordUseCase {
  constructor(
    @Inject(AUTH_SERVICE) private readonly authService: IAuthService,
    @Inject(USER_REPOSITORY) private readonly userRepository: IUserRepository,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(userName: string, password: string, newPassword: string) {
    try {
      const user = await this.authService.validateUser(userName, password);
      if (!user) throw new UnauthorizedException('Invalid credentials');
      const hashedPassword = await this.authService.hashPassword(newPassword);
      await this.userRepository.updatePassword(user.id, hashedPassword);
      return {
        message: 'Password changed successfully',
      };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
