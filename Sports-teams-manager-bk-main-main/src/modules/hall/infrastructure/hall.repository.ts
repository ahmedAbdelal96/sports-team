import { Injectable } from '@nestjs/common';
import { CurrentUser } from 'src/types/current-user.interface';
import { buildOrderBy, getPagination } from 'src/utils/pagination';
import { PrismaService } from '../../database/prisma.service';
import { Hall } from '../domain/hall.entity';
import { IHallRepository } from '../domain/hall.repository.interface';
import { HallMapper } from './hall.mapper';

@Injectable()
export class HallRepository implements IHallRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: HallMapper,
  ) {}

  async create(hall: Hall): Promise<Hall> {
    const mapped = await this.mapper.toPrisma(hall);
    const createdHall = await this.prisma.hall.create({
      data: {
        ...mapped,
      },
      include: {
        club: true,
      },
    });
    return await this.mapper.toDomain(createdHall);
  }

  async update(id: string, hall: Partial<Hall>): Promise<Hall> {
    const mapped = await this.mapper.toPrisma(hall as Hall);
    const updatedHall = await this.prisma.hall.update({
      where: { id },
      data: {
        name: mapped.name,
        location: mapped.location,
        images: mapped.images,
      },
      include: {
        club: true,
      },
    });
    return await this.mapper.toDomain(updatedHall);
  }

  async findAll(query: any, currentUser: CurrentUser) {
    const { limit, skip } = getPagination(query.page, query.per_page);
    const orderBy = buildOrderBy(query);
    const where = this.buildWhereClause(query, currentUser);
    const [halls, total] = await this.prisma.$transaction([
      this.prisma.hall.findMany({
        skip: skip || undefined,
        take: limit || undefined,
        where,
        orderBy,
        include: {
          club: true,
          trainingSessions: {
            include: {
              team: true,
            },
          },
          matches: {
            include: {
              team: true,
            },
          },
        },
      }),
      this.prisma.hall.count({ where }),
    ]);

    const pageCount = Math.ceil(total / limit);

    return {
      data: await Promise.all(halls.map((hall) => this.mapper.toDomain(hall))),
      pageCount,
    };
  }

  async findById(id: string): Promise<Hall | null> {
    const hall = await this.prisma.hall.findUnique({
      where: {
        id,
      },
      include: {
        club: true,
        trainingSessions: true,
        matches: true,
      },
    });
    return await this.mapper.toDomain(hall);
  }

  async findByIds(ids: string[]): Promise<Hall[]> {
    const halls = await this.prisma.hall.findMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
    return await Promise.all(halls.map((hall) => this.mapper.toDomain(hall)));
  }

  async findByName(name: string, clubId: string): Promise<Hall | null> {
    const hall = await this.prisma.hall.findFirst({
      where: { name, clubId },
    });
    return await this.mapper.toDomain(hall);
  }

  async delete(id: string): Promise<void> {
    const hall = await this.prisma.hall.delete({
      where: {
        id,
      },
    });
  }

  async deleteByIds(ids: string[]): Promise<void> {
    await this.prisma.hall.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async deleteHallImages(id: string, images: string[]): Promise<void> {
    await this.prisma.hall.update({
      where: { id },
      data: {
        images,
      },
    });
  }

  private buildWhereClause(
    query: { name: string; team: string },
    currentUser: CurrentUser,
  ) {
    const { name, team } = query;

    const whereClause: any = {};

    if (team && team !== 'all-teams') {
      const teamIds = team.split('.').map((item: string) => item.trim());
      whereClause.club = {
        teams: {
          some: {
            id: {
              in: teamIds,
            },
          },
        },
      };
    } else if (currentUser.teamsIds.length > 0) {
      whereClause.club = {
        teams: {
          some: {
            id: {
              in: currentUser.teamsIds,
            },
          },
        },
      };
    }

    // Name condition
    if (name) {
      whereClause.name = {
        contains: name,
        mode: 'insensitive',
      };
    }

    return whereClause;
  }
}
