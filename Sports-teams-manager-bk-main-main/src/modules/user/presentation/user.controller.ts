import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
  Req,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Request } from 'express';
import { PermissionsEnum } from 'src/enums/permissions.enum';
import { DeleteUserUseCase } from 'src/modules/user/application/delete-user-usecase';
import { DeleteUsersUseCase } from 'src/modules/user/application/delete-users-usercase';
import { FindUserPermissionsUseCase } from 'src/modules/user/application/find-user-permissions-usecase';
import { FindUsersUseCase } from 'src/modules/user/application/find-users-usecase';
import { UpdateUserUseCase } from 'src/modules/user/application/update-user.usecase';
import { UserMapper } from 'src/modules/user/infrastructure/user.mapper';
import { LogoValidationOptions } from 'src/utils/multer-options';
import { PermissionsMetaData } from '../../../presentation/decorators/permissions.decorator';
import { CreateUserUseCase } from '../application/create-user.usecase';
import { FindOneUserUseCase } from '../application/find-one-user-usecase';
import { SendVerificationEmailUseCase } from '../application/send-verification-email.usecase';
import { CreateUserVM } from './createUserVM';
import { UserVM } from './UserVM';

@Controller('user')
export class UserController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly deleteUserUseCase: DeleteUserUseCase,
    private readonly deleteManyUsersUseCase: DeleteUsersUseCase,
    private readonly findOneUserUseCase: FindOneUserUseCase,
    private readonly findUsersUseCase: FindUsersUseCase,
    private readonly findUsersPermissionsUseCase: FindUserPermissionsUseCase,
    private readonly sendVerificationEmailuseCase: SendVerificationEmailUseCase,
    private updateUserUseCase: UpdateUserUseCase,
    private userMapper: UserMapper,
  ) {}

  @Post()
  @PermissionsMetaData(PermissionsEnum.create_users)
  @UseInterceptors(FileInterceptor('avatar', LogoValidationOptions))
  async create(
    @Body() dto: CreateUserVM,
    @UploadedFile() file: Express.Multer.File,
    @Req() req: Request,
  ) {
    const record = await this.userMapper.toDomain(dto);
    const user = await this.createUserUseCase.execute(record, req.user, file);
    return UserVM.toViewModel(user);
  }

  @Get()
  async findAll(
    @Query()
    query: any,
    @Req() req: Request,
  ) {
    const { data, pageCount, ...rest } = await this.findUsersUseCase.execute(
      query,
      req.user,
    );
    return { data: data.map(UserVM.toViewModel), pageCount, ...rest };
  }

  @Get('me')
  async findMe(@Req() req: Request) {
    const user = await this.findOneUserUseCase.execute(req.user.id, req.user);
    return UserVM.toViewModel(user);
  }

  @Get('permissions')
  async findMyPermissions(@Req() req: Request) {
    return await this.findUsersPermissionsUseCase.execute(req.user.id);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const user = await this.findOneUserUseCase.execute(id, req.user);
    return UserVM.toViewModel(user);
  }

  @Put(':id')
  @UseInterceptors(FileInterceptor('avatar', LogoValidationOptions))
  async update(
    @Param('id') id: string,
    @Body() dto: CreateUserVM,
    @UploadedFile() file: Express.Multer.File,
    @Req() req: Request,
  ) {
    const record = await this.userMapper.toDomain(dto);
    const user = await this.updateUserUseCase.execute(
      id,
      record,
      req.user,
      file,
    );
    return UserVM.toViewModel(user);
  }

  @Delete()
  @PermissionsMetaData(PermissionsEnum.delete_users)
  async remove(@Query('ids') ids: string, @Req() req: Request) {
    const idArray = ids.split(',');
    return await this.deleteManyUsersUseCase.execute(idArray, req.user);
  }

  @Post('verification-email')
  @PermissionsMetaData(PermissionsEnum.edit_users, PermissionsEnum.create_users)
  async sendVerificationEmail(
    @Body() dto: { id: string },
    @Req() req: Request,
  ) {
    return await this.sendVerificationEmailuseCase.execute(dto.id, req.user);
  }

  @Patch('fcm-token/:id')
  async updateFCMToken(
    @Body('FCMToken') FCMToken: string,
    @Param('id') id: string,
    @Req() req: Request,
  ) {
    console.log(FCMToken);
    return await this.updateUserUseCase.updateFCMTokenTODB(id, FCMToken);
  }
}
