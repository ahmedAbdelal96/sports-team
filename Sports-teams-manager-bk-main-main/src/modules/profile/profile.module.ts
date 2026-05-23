import { Module } from '@nestjs/common';
import { StorageModule } from '../storage/storage.module';
import { DeleteProfileAttachmentUseCase } from './application/delete-attachment-profile.usecase';
import { FindOneProfileUseCase } from './application/find-one-profile-usecase';
import { UpdateProfileUseCase } from './application/update-profile.usecase';
import { PROFILE_REPOSITORY } from './domain/profile.repository.interface';
import { ProfileFilesResolver } from './infrastructure/profile-files-resolver';
import { ProfileMapper } from './infrastructure/profile.mapper';
import { ProfileRepository } from './infrastructure/profile.repository';
import { ProfileController } from './presentation/profile.controller';

@Module({
  imports: [StorageModule],
  controllers: [ProfileController],
  providers: [
    ProfileMapper,
    FindOneProfileUseCase,
    UpdateProfileUseCase,
    DeleteProfileAttachmentUseCase,
    ProfileFilesResolver,
    { provide: PROFILE_REPOSITORY, useClass: ProfileRepository },
  ],
  exports: [PROFILE_REPOSITORY],
})
export class ProfileModule {}
