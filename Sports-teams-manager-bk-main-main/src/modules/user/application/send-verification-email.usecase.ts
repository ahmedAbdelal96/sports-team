import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { hash } from 'bcryptjs';
import {
  EMAIL_SERVICE,
  IEmailService,
} from 'src/modules/notification/email/domain/email.service.interface';

import {
  IUserRepository,
  USER_REPOSITORY,
} from 'src/modules/user/domain/user.repository.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import { generateRandomPassword } from 'src/utils/random-password';

@Injectable()
export class SendVerificationEmailUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepo: IUserRepository,
    @Inject(EMAIL_SERVICE) private readonly emailService: IEmailService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string, currentUser: CurrentUser) {
    try {
      const user = await this.userRepo.findById(id);

      if (!user) {
        throw new ConflictException({
          message: 'User not found',
          fieldErrors: { id: 'User not found' },
        });
      }

      if (!user.tempPassword) {
        throw new ConflictException({
          message: 'Email already verified',
        });
      }
      const randomPassword = generateRandomPassword(8);
      const hashedPassword = await hash(randomPassword, 10);
      await this.userRepo.updatePassword(id, hashedPassword);

      await this.emailService.sendSignUpEmail(user.email, randomPassword);
      return { message: 'Verification email sent' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
