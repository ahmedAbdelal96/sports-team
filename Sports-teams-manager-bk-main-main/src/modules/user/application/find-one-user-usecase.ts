import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import {
  IUserRepository,
  USER_REPOSITORY,
} from 'src/modules/user/domain/user.repository.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import { UserFilesResolver } from '../infrastructure/user-files-resolver';

@Injectable()
export class FindOneUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepo: IUserRepository,
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
    private readonly userFilesResolver: UserFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  // TODO add query type
  async execute(id: string, currentUser: CurrentUser) {
    try {
      const user = await this.userRepo.findById(id);
      if (!user) {
        throw new NotFoundException('User not found');
      }

      return await this.userFilesResolver.resolve(user);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
