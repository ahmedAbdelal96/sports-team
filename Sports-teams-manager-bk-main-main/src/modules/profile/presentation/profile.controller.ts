import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Put,
  Req,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { Request } from 'express';
import { PermissionsEnum } from 'src/enums/permissions.enum';
import { PermissionsMetaData } from '../../../presentation/decorators/permissions.decorator';
import { DeleteProfileAttachmentUseCase } from '../application/delete-attachment-profile.usecase';
import { FindOneProfileUseCase } from '../application/find-one-profile-usecase';
import { UpdateProfileUseCase } from '../application/update-profile.usecase';
import { ProfileMapper } from '../infrastructure/profile.mapper';
import { CreateProfileVM } from './createProfileVM';
import { ProfileVM } from './ProfileVM';
@Controller('profile')
export class ProfileController {
  constructor(
    private readonly findOneProfileUseCase: FindOneProfileUseCase,
    private readonly updateProfileUseCase: UpdateProfileUseCase,
    private readonly deleteProfileAttachmentUseCase: DeleteProfileAttachmentUseCase,
    private profileMapper: ProfileMapper,
  ) {}

  @Get(':id')
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const profile = await this.findOneProfileUseCase.execute(id);
    return ProfileVM.toViewModel(profile);
  }

  @Put(':id')
  @PermissionsMetaData(PermissionsEnum.edit_users)
  @UseInterceptors(
    FileFieldsInterceptor([
      { name: 'passportFiles' },
      { name: 'civilNumberFiles' },
      { name: 'birthCertificateFiles' },
      { name: 'loanContractFiles' },
    ]),
  )
  async update(
    @Param('id') id: string,
    @Body() dto: CreateProfileVM,
    @Req() req: Request,
    @UploadedFiles()
    files: {
      passportFiles?: Express.Multer.File[];
      civilNumberFiles?: Express.Multer.File[];
      birthCertificateFiles?: Express.Multer.File[];
      loanContractFiles?: Express.Multer.File[];
    },
  ) {
    const record = await this.profileMapper.toDomain(dto);
    const profile = await this.updateProfileUseCase.execute(
      id,
      record,
      req.user,
      files.passportFiles,
      files.civilNumberFiles,
      files.birthCertificateFiles,
      files.loanContractFiles,
    );
    return ProfileVM.toViewModel(profile);
  }

  @Delete(':id/attachment')
  @PermissionsMetaData(PermissionsEnum.edit_users, PermissionsEnum.delete_users)
  async deleteProfileAttachment(
    @Param('id') id: string,
    @Body('attachmentUrl') attachmentUrl: string,
    @Req() req: Request,
  ) {
    return await this.deleteProfileAttachmentUseCase.execute(
      id,
      attachmentUrl,
      req.user,
    );
  }
}
