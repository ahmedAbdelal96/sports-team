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
export class DeleteUsersUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepo: IUserRepository,
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(ids: string[], currentUser: CurrentUser) {
    try {
      const users = await this.userRepo.findByIds(ids);
      if (!users) {
        throw new NotFoundException('Users not found');
      }
      users.forEach(async (user) => {
        if (user.avatar) {
          const fileUuid = await this.storageService.getFileUUID(user.avatar);
          await this.storageService.deleteItem(
            FilesLocationsEnum.usersAvatars,
            fileUuid,
          );
        }
      });

      await this.userRepo.deleteByIds(ids);
      return { message: 'Users deleted' };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
