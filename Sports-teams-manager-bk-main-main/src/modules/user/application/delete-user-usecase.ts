import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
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

@Injectable()
export class DeleteUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepo: IUserRepository,
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string, currentUser: CurrentUser) {
    try {
      const user = await this.userRepo.findById(id);
      if (!user) {
        throw new NotFoundException('User not found');
      }

      if (user.avatar) {
        if (user.teamsIds.length > 0) {
          this.storageService.deleteItem(
            FilesLocationsEnum.usersAvatars,
            user.avatar,
          );
        }
      }
      return { message: 'User deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
