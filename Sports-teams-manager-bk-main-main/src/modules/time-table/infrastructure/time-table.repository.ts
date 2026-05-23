import { Injectable } from '@nestjs/common';
import { endOfDay, startOfDay } from 'date-fns';
import { CurrentUser } from 'src/types/current-user.interface';
import { buildOrderBy, getPagination } from 'src/utils/pagination';
import { PrismaService } from '../../database/prisma.service';
import { TimeTable } from '../domain/time-table.entity';
import { ITimeTableRepository } from '../domain/time-table.repository.interface';
import { TimeTableMapper } from './time-table.mapper';

@Injectable()
export class TimeTableRepository implements ITimeTableRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: TimeTableMapper,
  ) {}

  async create(timeTable: TimeTable): Promise<TimeTable> {
    const mapped = await this.mapper.toPrisma(timeTable);
    const createdTimeTable = await this.prisma.timeTable.create({
      data: {
        ...mapped,
      },
      include: {
        team: true,
        season: true,
      },
    });
    return await this.mapper.toDomain(createdTimeTable);
  }

  async update(id: string, timeTable: Partial<TimeTable>): Promise<TimeTable> {
    const mapped = await this.mapper.toPrisma(timeTable as TimeTable);
    const updatedTimeTable = await this.prisma.timeTable.update({
      where: { id },
      data: {
        ...mapped,
      },
      include: {
        team: true,
        season: true,
      },
    });
    return await this.mapper.toDomain(updatedTimeTable);
  }

  async findAll(query: any, currentUser: CurrentUser) {
    const { limit, skip } = getPagination(query.page, query.per_page);
    const orderBy = buildOrderBy(query);
    const where = this.buildWhereClause(query, currentUser);
    const [timeTables, total] = await this.prisma.$transaction([
      this.prisma.timeTable.findMany({
        skip: skip || undefined,
        take: limit || undefined,
        where,
        orderBy,
        include: {
          team: true,
          season: true,
        },
      }),
      this.prisma.timeTable.count({ where }),
    ]);

    const pageCount = Math.ceil(total / limit);

    return {
      data: await Promise.all(
        timeTables.map((timeTable) => this.mapper.toDomain(timeTable)),
      ),
      pageCount,
    };
  }

  async findById(id: string): Promise<TimeTable | null> {
    const timeTable = await this.prisma.timeTable.findUnique({
      where: {
        id,
      },
      include: {
        team: true,
        season: true,
      },
    });
    return await this.mapper.toDomain(timeTable);
  }

  async findByIds(ids: string[]): Promise<TimeTable[]> {
    const timeTables = await this.prisma.timeTable.findMany({
      where: {
        id: {
          in: ids,
        },
      },
      include: {
        team: true,
        season: true,
      },
    });
    return await Promise.all(
      timeTables.map((timeTable) => this.mapper.toDomain(timeTable)),
    );
  }

  async delete(id: string): Promise<void> {
    const timeTable = await this.prisma.timeTable.delete({
      where: {
        id,
      },
    });
  }

  async deleteByIds(ids: string[]): Promise<void> {
    await this.prisma.timeTable.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async deleteTimeTableDocuments(
    id: string,
    documents: string[],
  ): Promise<void> {
    await this.prisma.timeTable.update({
      where: { id },
      data: {
        documents,
      },
    });
  }

  private buildWhereClause(query: any, currentUser: CurrentUser) {
    const { season, name, description, team, from, to } = query;

    const whereClause: any = {};

    if (team && team !== 'all-teams') {
      const teamIds = team.split('.').map((item: string) => item.trim());
      whereClause.team = {
        id: {
          in: teamIds,
        },
      };
    } else if (currentUser.teamsIds.length > 0) {
      whereClause.team = {
        id: {
          in: currentUser.teamsIds,
        },
      };
    }

    if (season) {
      const seasonList = season.split('.');
      whereClause.seasonId = {
        in: seasonList,
      };
    }

    if (name) {
      whereClause.name = {
        contains: name,
        mode: 'insensitive',
      };
    }

    if (description) {
      whereClause.description = {
        contains: description,
        mode: 'insensitive',
      };
    }

    if (from && !to) {
      whereClause.startDate = {
        gte: startOfDay(from),
      };
    }

    if (!from && to) {
      whereClause.startDate = {
        lte: endOfDay(to),
      };
    }

    if (from && to) {
      whereClause.startDate = {
        gte: startOfDay(from),
        lte: endOfDay(to),
      };
    }

    return whereClause;
  }
}
