import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
  IUserRepository,
  USER_REPOSITORY,
} from 'src/modules/user/domain/user.repository.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';

@Injectable()
export class FindUserPermissionsUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepo: IUserRepository,
    private readonly logger: SharedLoggerService,
  ) {}

  // TODO add query type
  async execute(id: string) {
    try {
      const permissions = await this.userRepo.findPermissions(id);
      if (!permissions) {
        throw new NotFoundException('User not found');
      }
      return permissions;
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
