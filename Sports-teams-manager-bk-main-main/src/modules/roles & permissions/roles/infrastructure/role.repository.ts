import { Injectable } from '@nestjs/common';
import { IRoleRepository } from 'src/modules/roles & permissions/roles/domain/role.repository.interface';
import { Role } from 'src/modules/roles & permissions/roles/domain/roles.entity';
import { CurrentUser } from 'src/types/current-user.interface';
import { PrismaService } from '../../../database/prisma.service';
import { RoleMapper } from './role.mapper';

@Injectable()
export class RoleRepository implements IRoleRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: RoleMapper,
  ) {}

  async findAll(query: any, currentUser: CurrentUser): Promise<Role[]> {
    // const { team } = query;
    // const whereClause: any = {};
    // if (team) {
    //   const teamIds = team.split('.');
    //   whereClause.teamId = {
    //     in: teamIds,
    //   };
    // } else if (currentUser.teamsIds.length > 0) {
    //   whereClause.teamId = {
    //     in: currentUser.teamsIds,
    //   };
    // }
    const roles = await this.prisma.role.findMany({
      include: {
        permissions: true,
        users: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
    return await Promise.all(roles.map((role) => this.mapper.toDomain(role)));
  }

  async findById(id: string): Promise<Role | null> {
    const role = await this.prisma.role.findUnique({
      where: {
        id,
      },
      include: {
        permissions: true,
        users: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });
    return await this.mapper.toDomain(role);
  }

  async findByIds(ids: string[]): Promise<Role[]> {
    const roles = await this.prisma.role.findMany({
      where: {
        id: {
          in: ids,
        },
      },
      include: {
        permissions: true,
        users: true,
      },
    });
    return await Promise.all(roles.map((role) => this.mapper.toDomain(role)));
  }

  async findByName(name: string): Promise<Role | null> {
    const role = await this.prisma.role.findFirst({
      where: {
        name,
      },
      include: {
        permissions: true,
        users: true,
      },
    });
    return await this.mapper.toDomain(role);
  }

  async create(role: Role): Promise<Role> {
    const record = await this.mapper.toPrisma(role);
    const createdRole = await this.prisma.role.create({
      data: {
        name: record.name,
        permissions: {
          connect: record.permissionsIds.map((id: string) => ({ id })),
        },
      },
      include: {
        permissions: true,
        users: true,
      },
    });
    return await this.mapper.toDomain(createdRole);
  }

  async update(id: string, role: Partial<Role>): Promise<Role> {
    const record = await this.mapper.toPrisma(role as Role);
    const updatedRole = await this.prisma.role.update({
      where: {
        id,
      },
      data: {
        name: record.name,
        ...(record.permissionsIds &&
          record.permissionsIds.length > 0 && {
            permissions: {
              set: [],
              connect: record.permissionsIds.map((permId: string) => ({
                id: permId,
              })),
            },
          }),
      },
      include: {
        permissions: true,
        users: true,
      },
    });
    return await this.mapper.toDomain(updatedRole);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.role.delete({
      where: {
        id,
      },
    });
  }

  async deleteByIds(ids: string[]): Promise<void> {
    await this.prisma.role.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }
}
