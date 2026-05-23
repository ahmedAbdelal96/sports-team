import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { Cache } from 'cache-manager';
import { User } from 'src/modules/user/domain/user.entity';
import { IUserRepository } from 'src/modules/user/domain/user.repository.interface';
import { CurrentUser } from 'src/types/current-user.interface';
import { buildOrderBy, getPagination } from 'src/utils/pagination';
import { PrismaService } from '../../database/prisma.service';
import { UserMapper } from './user.mapper';

@Injectable()
export class userRepository implements IUserRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: UserMapper,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  async create(user: User): Promise<User> {
    const mapped = await this.mapper.toPrisma(user);
    const createdUser = await this.prisma.user.create({
      data: {
        id: mapped.id,
        name: mapped.name,
        email: mapped.email?.toLowerCase(),
        password: mapped.password,
        roleId: mapped.roleId,
        civilNumber: mapped.civilNumber,
        nationality: mapped.nationality,
        gender: mapped.gender,
        tempPassword: mapped.tempPassword,
        birthDate: mapped.birthDate,
        phone: mapped.phone,
        avatar: mapped.avatar,
        FCMToken: mapped.FCMToken,
        teams: {
          connect: mapped.teamsIds.map((teamId: string) => ({ id: teamId })),
        },
        arabicName: mapped.arabicName,
      },
    });
    await this.prisma.profile.create({
      data: {
        userId: createdUser.id,
      },
    });
    return await this.mapper.toDomain(createdUser);
  }

  async update(id: string, user: Partial<User>): Promise<User> {
    const mapped = await this.mapper.toPrisma(user as User);
    let updatedUser: any;
    if (mapped.teamsIds.length > 0) {
      updatedUser = await this.prisma.user.update({
        where: { id },
        data: {
          name: mapped.name,
          arabicName: mapped.arabicName,
          email: mapped.email?.toLowerCase(),
          roleId: mapped.roleId,
          civilNumber: mapped.civilNumber,
          nationality: mapped.nationality,
          gender: mapped.gender,
          birthDate: mapped.birthDate,
          phone: mapped.phone,
          avatar: mapped.avatar,
          FCMToken: mapped.FCMToken,
          teams: {
            set: mapped.teamsIds.map((teamId: string) => ({ id: teamId })),
          },
        },
        include: {
          teams: true,
        },
      });
    } else {
      updatedUser = await this.prisma.user.update({
        where: { id },
        data: {
          name: mapped.name,
          arabicName: mapped.arabicName,
          email: mapped.email?.toLowerCase(),
          roleId: mapped.roleId,
          civilNumber: mapped.civilNumber,
          nationality: mapped.nationality,
          gender: mapped.gender,
          birthDate: mapped.birthDate,
          phone: mapped.phone,
          avatar: mapped.avatar,
          FCMToken: mapped.FCMToken,
        },
        include: {
          teams: true,
        },
      });
      return await this.mapper.toDomain(updatedUser);
    }
  }

  async updatePassword(id: string, password: string): Promise<User> {
    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: {
        password,
        tempPassword: false,
      },
    });
    return await this.mapper.toDomain(updatedUser);
  }

  async adminUpdatePassword(id: string, password: string): Promise<User> {
    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: {
        password,
        tempPassword: true,
      },
    });
    return await this.mapper.toDomain(updatedUser);
  }

  async findAll(query: any, currentUser: CurrentUser) {
    const { limit, skip } = getPagination(query.page, query.per_page);
    const orderBy = buildOrderBy(query);
    const where = this.buildWhereClause(query, currentUser);
    const [users, total, activeUsers, inactiveUsers] =
      await this.prisma.$transaction([
        this.prisma.user.findMany({
          skip: skip || undefined,
          take: limit || undefined,
          where,
          orderBy,
          include: {
            //TODO
            role: {
              include: {
                permissions: true,
              },
            },
            profile: true,
            teams: {
              include: {
                club: true,
              },
            },
          },
        }),
        this.prisma.user.count({ where }),
        this.prisma.user.count({ where: { ...where, tempPassword: false } }),
        this.prisma.user.count({ where: { ...where, tempPassword: true } }),
      ]);

    const pageCount = Math.ceil(total / limit);

    return {
      data: await Promise.all(users.map((user) => this.mapper.toDomain(user))),
      pageCount,
      totalUsers: total,
      activeUsers,
      inactiveUsers,
    };
  }

  async findById(id: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: {
        id,
      },
      include: {
        //TODO
        role: {
          include: {
            permissions: true,
          },
        },
        profile: true,
        teams: {
          include: {
            club: true,
          },
        },
      },
    });
    return await this.mapper.toDomain(user);
  }

  async findByIds(ids: string[]): Promise<User[]> {
    const users = await this.prisma.user.findMany({
      where: {
        id: {
          in: ids,
        },
      },
      include: {
        //TODO
        role: {
          include: {
            permissions: true,
          },
        },
        profile: true,
        teams: {
          include: {
            club: true,
          },
        },
      },
    });
    return await Promise.all(users.map((user) => this.mapper.toDomain(user)));
  }

  async findByRole(roleId: string): Promise<User[]> {
    const users = await this.prisma.user.findMany({
      where: {
        roleId,
      },
      include: {
        //TODO
        role: {
          include: {
            permissions: true,
          },
        },
        profile: true,
        teams: {
          include: {
            club: true,
          },
        },
      },
    });
    return await Promise.all(users.map((user) => this.mapper.toDomain(user)));
  }

  async findByName(name: string): Promise<User | null> {
    const user = await this.prisma.user.findFirst({
      where: {
        name,
      },
      include: {
        //TODO
        role: {
          include: {
            permissions: true,
          },
        },
        profile: true,
        teams: {
          include: {
            club: true,
          },
        },
      },
    });
    return await this.mapper.toDomain(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.prisma.user.findFirst({
      where: {
        email: {
          equals: email,
          mode: 'insensitive',
        },
      },
      include: {
        //TODO
        role: {
          include: {
            permissions: true,
          },
        },
        profile: true,
        teams: {
          include: {
            club: true,
          },
        },
      },
    });

    return await this.mapper.toDomain(user);
  }

  async findByPhone(phone: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: {
        phone,
      },
      include: {
        //TODO
        role: {
          include: {
            permissions: true,
          },
        },
        profile: true,
        teams: {
          include: {
            club: true,
          },
        },
      },
    });
    return await this.mapper.toDomain(user);
  }

  async findByCivilNumber(civilNumber: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: {
        civilNumber,
      },
      include: {
        //TODO
        role: {
          include: {
            permissions: true,
          },
        },
        profile: true,
        teams: {
          include: {
            club: true,
          },
        },
      },
    });
    return await this.mapper.toDomain(user);
  }

  async findPermissions(id: string): Promise<string[]> {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: {
        role: {
          include: {
            permissions: true,
          },
        },
      },
    });

    if (!user || !user.role) {
      return [];
    }

    return user.role.permissions.map((permission) => permission.code as string);
  }

  async delete(id: string): Promise<void> {
    const user = await this.prisma.user.delete({
      where: {
        id,
      },
    });
  }

  async deleteByIds(ids: string[]): Promise<void> {
    await this.prisma.user.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async deleteAvatar(userId: string): Promise<void> {
    await this.prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        avatar: null,
      },
    });
  }

  private buildWhereClause(
    query: {
      name: string;
      civilNumber: string;
      gender: string;
      status: string;
      role: string;
      team: string;
    },
    currentUser: CurrentUser,
  ) {
    const { name, gender, status, role, civilNumber } = query;

    const whereClause: any = {};
    if (query.team && query.team !== 'all-teams') {
      let teamIds = query.team.split('.').map((item: string) => item.trim());
      whereClause.teams = {
        some: {
          id: {
            in: teamIds,
          },
        },
      };
    } else if (currentUser.teamsIds.length > 0) {
      whereClause.teams = {
        some: {
          id: {
            in: currentUser.teamsIds,
          },
        },
      };
    }

    // Name condition
    if (name) {
      whereClause.OR = [
        {
          name: {
            contains: name,
            mode: 'insensitive',
          },
        },
        {
          email: {
            contains: name,
            mode: 'insensitive',
          },
        },
        {
          phone: {
            contains: name,
            mode: 'insensitive',
          },
        },
      ];
    }

    // Civil number condition
    if (civilNumber) {
      whereClause.civilNumber = {
        contains: civilNumber,
        mode: 'insensitive',
      };
    }

    // Gender condition
    if (gender) {
      const genderList = gender.split('.').map((item: string) => item.trim());
      if (genderList.length > 0) {
        whereClause.gender = {
          in: genderList,
        };
      }
    }

    // Status condition
    if (status) {
      const statusList = status.split('.').map((item: string) => item.trim());
      if (statusList.length > 0) {
        whereClause.tempPassword = {
          in: statusList,
        };
      }
    }

    // Role condition
    if (role) {
      const roleList = role.split('.').map((item: string) => item.trim());
      if (roleList.length > 0) {
        whereClause.roleId = {
          in: roleList,
        };
      }
    }

    return whereClause;
  }

  async findUsersByTeamId(teamId: string): Promise<User[]> {
    const users = await this.prisma.user.findMany({
      where: {
        teams: {
          some: {
            id: teamId,
          },
        },
      },
      include: {
        role: {
          include: {
            permissions: true,
          },
        },
        profile: true,
        teams: {
          include: {
            club: true,
          },
        },
      },
    });

    return await Promise.all(users.map((user) => this.mapper.toDomain(user)));
  }
}
