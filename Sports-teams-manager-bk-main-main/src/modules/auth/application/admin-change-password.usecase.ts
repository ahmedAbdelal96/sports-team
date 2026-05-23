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
import { CurrentUser } from 'src/types/current-user.interface';

@Injectable()
export class ChangePasswordByAdminUseCase {
  constructor(
    @Inject(AUTH_SERVICE) private readonly authService: IAuthService,
    @Inject(USER_REPOSITORY) private readonly userRepository: IUserRepository,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(userId: string, password: string, currentUser: CurrentUser) {
    try {
      const user = await this.userRepository.findById(userId);
      if (!user) throw new UnauthorizedException('Invalid credentials');

      const hashedPassword = await this.authService.hashPassword(password);
      await this.userRepository.adminUpdatePassword(user.id, hashedPassword);
      return {
        message: 'Password changed successfully',
      };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
