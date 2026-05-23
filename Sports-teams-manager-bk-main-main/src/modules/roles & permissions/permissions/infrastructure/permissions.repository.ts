import { Injectable } from '@nestjs/common';
import { IPermissionRepository } from 'src/modules/roles & permissions/permissions/domain/permission.repository.interface';
import { Permission } from 'src/modules/roles & permissions/permissions/domain/permissions.entity';
import { PrismaService } from '../../../database/prisma.service';
import { PermissionMapper } from './permissions.mapper';

@Injectable()
export class PermissionRepository implements IPermissionRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: PermissionMapper,
  ) {}

  async findAll(): Promise<Permission[]> {
    const permissions = await this.prisma.permission.findMany();
    return await Promise.all(
      permissions.map((permission) => this.mapper.toDomain(permission)),
    );
  }

  async findById(id: string): Promise<Permission | null> {
    const permission = await this.prisma.permission.findUnique({
      where: {
        id,
      },
    });
    return await this.mapper.toDomain(permission);
  }

  async findByIds(ids: string[]): Promise<Permission[]> {
    const permissions = await this.prisma.permission.findMany({
      where: {
        id: {
          in: ids,
        },
      },
    });

    return await Promise.all(
      permissions.map((permission) => this.mapper.toDomain(permission)),
    );
  }

  async findByCode(code: string): Promise<Permission | null> {
    const permission = await this.prisma.permission.findUnique({
      where: {
        code,
      },
    });
    return await this.mapper.toDomain(permission);
  }

  async create(permission: Permission): Promise<Permission> {
    const record = await this.mapper.toPrisma(permission);
    const createdPermission = await this.prisma.permission.create({
      data: record,
    });
    return await this.mapper.toDomain(createdPermission);
  }

  async update(
    id: string,
    permission: Partial<Permission>,
  ): Promise<Permission> {
    const record = this.mapper.toPrisma(permission as Permission);
    const updatedPermission = await this.prisma.permission.update({
      where: {
        id,
      },
      data: record,
    });
    return await this.mapper.toDomain(updatedPermission);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.permission.delete({
      where: {
        id,
      },
    });
  }
}
