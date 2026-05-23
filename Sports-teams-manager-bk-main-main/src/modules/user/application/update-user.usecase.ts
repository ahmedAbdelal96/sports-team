import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { User } from 'src/modules/user/domain/user.entity';
import { CurrentUser } from 'src/types/current-user.interface';

import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IPushNotificationService,
  PUSH_NOTIFICATION_SERVICE,
} from 'src/modules/notification/push-notification/domain/push-notification.service.interface';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import {
  IUserRepository,
  USER_REPOSITORY,
} from 'src/modules/user/domain/user.repository.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { UserFilesResolver } from '../infrastructure/user-files-resolver';

@Injectable()
export class UpdateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepo: IUserRepository,
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
    private readonly logger: SharedLoggerService,
    private readonly userFilesResolver: UserFilesResolver,
  ) {}

  async execute(
    id: string,
    input: User,
    currentUser: CurrentUser,
    file?: Express.Multer.File,
  ) {
    try {
      const { id: dumpId, ...rest } = input;

      if (rest.email) {
        await this.validateUniqueEmail(id, rest.email);
      }

      if (rest.phone) {
        await this.validateUnqiuePhone(id, rest.phone);
      }

      if (rest.civilNumber) {
        await this.validateUniqueCivilNumber(id, rest.civilNumber);
      }

      const user = await this.userRepo.findById(id);

      if (!user) {
        throw new ConflictException({
          message: 'User not found',
          fieldErrors: { id: 'User not found' },
        });
      }

      if (file) {
        await Promise.all([
          this.storageService.deleteItem(
            FilesLocationsEnum.usersAvatars,
            user.avatar,
          ),
          (rest.avatar = await this.storageService.upload(
            FilesLocationsEnum.usersAvatars,
            file,
          )),
        ]);
      }

      const updatedUser = await this.userRepo.update(id, rest);

      if (rest.FCMToken) {
        await this.updateFCMToken(updatedUser, rest.FCMToken);
      }

      return await this.userFilesResolver.resolve(updatedUser);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }

  async updateFCMTokenTODB(id: string, FCMToken: string) {
    const user = await this.userRepo.findById(id);
    if (!user) {
      throw new ConflictException({
        message: 'User not found',
        fieldErrors: { id: 'User not found' },
      });
    }
    const updatedUser = await this.userRepo.update(id, { FCMToken });
    await this.updateFCMToken(updatedUser, FCMToken);
    return await this.userFilesResolver.resolve(updatedUser);
  }

  private async validateUniqueEmail(id: string, email: string) {
    const user = await this.userRepo.findByEmail(email);
    if (user && user.id !== id) {
      throw new ConflictException({
        message: 'Email already exists',
        fieldErrors: { email: 'Email already exists' },
      });
    }
  }

  private async validateUnqiuePhone(id: string, phone: string) {
    const userByPhone = await this.userRepo.findByPhone(phone);
    if (userByPhone && userByPhone.id !== id) {
      throw new ConflictException({
        message: 'Phone already exists',
        fieldErrors: { phone: 'Phone already exists' },
      });
    }
  }

  private async validateUniqueCivilNumber(id: string, civilNumber: string) {
    const userByCivilNumber =
      await this.userRepo.findByCivilNumber(civilNumber);
    if (userByCivilNumber && userByCivilNumber.id !== id) {
      throw new ConflictException({
        message: 'Civil number already exists',
        fieldErrors: { civilNumber: 'Civil number already exists' },
      });
    }
  }

  private async updateFCMToken(updatedUser: User, FCMToken: string) {
    console.log(updatedUser);
    if (FCMToken) {
      this.pushNotificationService.updateFCMToken(
        'all',
        updatedUser.FCMToken,
        FCMToken,
      );
      updatedUser.teams.forEach((team) => {
        this.pushNotificationService.updateFCMToken(
          team.id,
          updatedUser.FCMToken,
          FCMToken,
        ),
          this.pushNotificationService.updateFCMToken(
            team.sportId,
            updatedUser.FCMToken,
            FCMToken,
          );
      });
    }
  }
}
