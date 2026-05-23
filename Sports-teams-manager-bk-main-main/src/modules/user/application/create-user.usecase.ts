import {
  ConflictException,
  ForbiddenException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import { PermissionsEnum } from 'src/enums/permissions.enum';
import {
  AUTH_SERVICE,
  IAuthService,
} from 'src/modules/auth/domain/auth.service.interface';
import {
  EMAIL_SERVICE,
  IEmailService,
} from 'src/modules/notification/email/domain/email.service.interface';
import {
  IRoleRepository,
  ROLE_REPOSITORY,
} from 'src/modules/roles & permissions/roles/domain/role.repository.interface';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { User } from 'src/modules/user/domain/user.entity';
import {
  IUserRepository,
  USER_REPOSITORY,
} from 'src/modules/user/domain/user.repository.interface';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import { generateRandomPassword } from 'src/utils/random-password';
import { UserFilesResolver } from '../infrastructure/user-files-resolver';

@Injectable()
export class CreateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepo: IUserRepository,
    @Inject(STORAGE_SERVICE) private readonly storageService: IStorageService,
    @Inject(AUTH_SERVICE) private readonly authService: IAuthService,
    @Inject(ROLE_REPOSITORY) private readonly roleRepo: IRoleRepository,
    @Inject(EMAIL_SERVICE) private readonly emailService: IEmailService,
    private readonly logger: SharedLoggerService,
    private readonly userFilesResolver: UserFilesResolver,
  ) {}

  async execute(
    dto: User,
    currentUser: CurrentUser,
    file?: Express.Multer.File,
  ) {
    try {
      console.log(dto);

      await this.validateUniqueEmailAndPhoneAndCivilNumber(
        dto.email,
        dto.phone,
        dto.civilNumber,
      );

      const role = await this.roleRepo.findById(dto.roleId);
      if (!role) {
        throw new NotFoundException('Role not found');
      }

      // if role permissions has code named Owners Permissions
      if (
        role.permissions.some(
          (permission) =>
            permission.code === PermissionsEnum.owners_permissions,
        ) &&
        !currentUser.permissions.some(
          (permission) => permission === PermissionsEnum.owners_permissions,
        )
      ) {
        throw new ForbiddenException(
          'You are not allowed to create a user with this role',
        );
      }

      const randomPassword = generateRandomPassword(4);
      dto.password = await this.authService.hashPassword(randomPassword);

      let user = await this.userRepo.create(dto);

      if (file) {
        dto.avatar = await this.storageService.upload(
          FilesLocationsEnum.usersAvatars,
          file,
        );
        user = await this.userRepo.update(user.id, { avatar: dto.avatar });
      }

      await this.emailService.sendSignUpEmail(user.email, randomPassword);

      return await this.userFilesResolver.resolve(user);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }

  private async validateUniqueEmailAndPhoneAndCivilNumber(
    email: string,
    phone: string,
    civilNumber: string,
  ) {
    const user = await this.userRepo.findByEmail(email);
    if (user) {
      throw new ConflictException({
        message: 'Email already exists',
        fieldErrors: { email: ['Email already exists'] },
      });
    }
    if (phone) {
      const userByPhone = await this.userRepo.findByPhone(phone);
      if (userByPhone) {
        throw new ConflictException({
          message: 'Phone already exists',
          fieldErrors: { phone: 'Phone already exists' },
        });
      }
    }

    const userByCivilNumber =
      await this.userRepo.findByCivilNumber(civilNumber);
    if (userByCivilNumber) {
      throw new ConflictException({
        message: 'Civil number already exists',
        fieldErrors: { civilNumber: 'Civil number already exists' },
      });
    }
  }
}
