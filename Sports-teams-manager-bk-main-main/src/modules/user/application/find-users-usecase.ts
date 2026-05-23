import { Inject, Injectable } from '@nestjs/common';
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
export class FindUsersUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepo: IUserRepository,
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
    private readonly logger: SharedLoggerService,
    private readonly userFilesResolver: UserFilesResolver,
  ) {}

  // TODO add query type
  async execute(query: any, currentUser: CurrentUser) {
    try {
      const { data, pageCount, ...rest } = await this.userRepo.findAll(
        query,
        currentUser,
      );

      return {
        data: await Promise.all(
          data.map(async (user) => await this.userFilesResolver.resolve(user)),
        ),
        pageCount,
        ...rest,
      };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
