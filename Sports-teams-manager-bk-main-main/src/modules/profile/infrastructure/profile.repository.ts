import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { Profile } from '../domain/profile.entity';
import { IProfileRepository } from '../domain/profile.repository.interface';
import { ProfileMapper } from './profile.mapper';

@Injectable()
export class ProfileRepository implements IProfileRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: ProfileMapper,
  ) {}

  async update(id: string, profile: Profile): Promise<Profile> {
    const mapped = await this.mapper.toPrisma(profile);

    const existingProfile = await this.prisma.profile.findUnique({
      where: { id },
    });

    const updatedProfile = await this.prisma.profile.update({
      where: { id },
      data: {
        ...mapped,
        passportFiles: [
          ...existingProfile.passportFiles,
          ...mapped.passportFiles.map((fileUUID) => fileUUID),
        ],
        civilNumberFiles: [
          ...existingProfile.civilNumberFiles,
          ...mapped.civilNumberFiles.map((fileUUID) => fileUUID),
        ],
        birthCertificateFiles: [
          ...existingProfile.birthCertificateFiles,
          ...mapped.birthCertificateFiles.map((fileUUID) => fileUUID),
        ],
        loanContractFiles: [
          ...existingProfile.loanContractFiles,
          ...mapped.loanContractFiles.map((fileUUID) => fileUUID),
        ],
      },
      include: {
        user: true,
      },
    });
    return await this.mapper.toDomain(updatedProfile);
  }

  async findById(id: string): Promise<Profile | null> {
    const profile = await this.prisma.profile.findUnique({
      where: {
        id,
      },
      include: {
        user: true,
      },
    });
    return await this.mapper.toDomain(profile);
  }

  async findByUserId(userId: string): Promise<Profile | null> {
    const profile = await this.prisma.profile.findUnique({
      where: {
        userId,
      },
      include: {
        user: true,
      },
    });
    return await this.mapper.toDomain(profile);
  }

  async findByIds(ids: string[]): Promise<Profile[]> {
    const profiles = await this.prisma.profile.findMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
    return await Promise.all(
      profiles.map((profile) => this.mapper.toDomain(profile)),
    );
  }

  async deleteAttachment(id: string, partialProfile: Profile) {
    const mapped = await this.mapper.toPrisma(partialProfile);
    const updatedProfile = await this.prisma.profile.update({
      where: { id },
      data: {
        passportFiles: mapped.passportFiles,
        civilNumberFiles: mapped.civilNumberFiles,
        birthCertificateFiles: mapped.birthCertificateFiles,
        loanContractFiles: mapped.loanContractFiles,
      },
    });

    return await this.mapper.toDomain(updatedProfile);
  }
}
