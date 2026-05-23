import { forwardRef, Module } from '@nestjs/common';
import { CreateUserUseCase } from 'src/modules/user/application/create-user.usecase';
import { DeleteUserUseCase } from 'src/modules/user/application/delete-user-usecase';
import { DeleteUsersUseCase } from 'src/modules/user/application/delete-users-usercase';
import { FindOneUserUseCase } from 'src/modules/user/application/find-one-user-usecase';
import { FindUserPermissionsUseCase } from 'src/modules/user/application/find-user-permissions-usecase';
import { FindUsersUseCase } from 'src/modules/user/application/find-users-usecase';
import { SendVerificationEmailUseCase } from 'src/modules/user/application/send-verification-email.usecase';
import { UpdateUserUseCase } from 'src/modules/user/application/update-user.usecase';
import { USER_REPOSITORY } from 'src/modules/user/domain/user.repository.interface';
import { UserController } from 'src/modules/user/presentation/user.controller';
import { AuthModule } from '../auth/auth.module';
import { NotificationModule } from '../notification/notification.module';
import { RoleModule } from '../roles & permissions/roles/role.module';
import { StorageModule } from '../storage/storage.module';
import { UserFilesResolver } from './infrastructure/user-files-resolver';
import { UserMapper } from './infrastructure/user.mapper';
import { userRepository } from './infrastructure/user.repository';
@Module({
  imports: [
    StorageModule,
    forwardRef(() => NotificationModule),
    forwardRef(() => AuthModule),
    RoleModule,
  ],
  controllers: [UserController],
  providers: [
    UserMapper,
    CreateUserUseCase,
    DeleteUserUseCase,
    DeleteUsersUseCase,
    FindOneUserUseCase,
    FindUsersUseCase,
    FindUserPermissionsUseCase,
    SendVerificationEmailUseCase,
    UpdateUserUseCase,
    UserFilesResolver,
    { provide: USER_REPOSITORY, useClass: userRepository },
  ],
  exports: [USER_REPOSITORY],
})
export class UserModule {}
