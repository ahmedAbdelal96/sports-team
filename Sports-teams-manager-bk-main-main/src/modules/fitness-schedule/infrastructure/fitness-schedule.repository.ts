import { Injectable } from '@nestjs/common';
import { endOfDay, startOfDay } from 'date-fns';
import { CurrentUser } from 'src/types/current-user.interface';
import { buildOrderBy, getPagination } from 'src/utils/pagination';
import { PrismaService } from '../../database/prisma.service';
import { FitnessSchedule } from '../domain/fitness-schedule.entity';
import { IFitnessScheduleRepository } from '../domain/fitness-schedule.repository.interface';
import { FitnessScheduleMapper } from './fitness-schedule.mapper';

@Injectable()
export class FitnessScheduleRepository implements IFitnessScheduleRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: FitnessScheduleMapper,
  ) {}

  async create(fitnessSchedule: FitnessSchedule): Promise<FitnessSchedule> {
    const mapped = await this.mapper.toPrisma(fitnessSchedule);
    const createdFitnessSchedule = await this.prisma.fitnessSchedule.create({
      data: {
        ...mapped,
      },
      include: {
        user: true,
        season: true,
        team: true,
        injuries: true,
      },
    });
    return await this.mapper.toDomain(createdFitnessSchedule);
  }

  async update(
    id: string,
    fitnessSchedule: Partial<FitnessSchedule>,
  ): Promise<FitnessSchedule> {
    const mapped = await this.mapper.toPrisma(
      fitnessSchedule as FitnessSchedule,
    );
    const updatedFitnessSchedule = await this.prisma.fitnessSchedule.update({
      where: { id },
      data: {
        ...mapped,
      },
      include: {
        user: true,
        season: true,
        team: true,
        injuries: true,
      },
    });
    return await this.mapper.toDomain(updatedFitnessSchedule);
  }

  async findAll(query: any, currentUser: CurrentUser) {
    const { limit, skip } = getPagination(query.page, query.per_page);
    const orderBy = buildOrderBy(query);
    const where = this.buildWhereClause(query, currentUser);

    const [fitnessSchedules, total, activeSchedules, completedSchedules] =
      await this.prisma.$transaction([
        this.prisma.fitnessSchedule.findMany({
          skip: skip || undefined,
          take: limit || undefined,
          where,
          orderBy,
          include: {
            user: true,
            season: true,
            team: true,
            injuries: true,
          },
        }),
        this.prisma.fitnessSchedule.count({ where }),
        // Active schedules (current date is between start and end date)
        this.prisma.fitnessSchedule.count({
          where: {
            ...where,
            startDate: { lte: new Date() },
            endDate: { gte: new Date() },
          },
        }),
        // Completed schedules (end date has passed)
        this.prisma.fitnessSchedule.count({
          where: {
            ...where,
            endDate: { lt: new Date() },
          },
        }),
      ]);

    // Count unique users
    const uniqueUsers = await this.prisma.fitnessSchedule.groupBy({
      by: ['userId'],
      where,
      _count: true,
    });

    const pageCount = Math.ceil(total / limit);
    const upcomingSchedules = total - activeSchedules - completedSchedules;

    return {
      data: await Promise.all(
        fitnessSchedules.map((fitnessSchedule) =>
          this.mapper.toDomain(fitnessSchedule),
        ),
      ),
      pageCount,
      activeSchedules,
      completedSchedules,
      upcomingSchedules,
      uniqueUsers: uniqueUsers.length,
    };
  }

  async findById(id: string): Promise<FitnessSchedule | null> {
    const fitnessSchedule = await this.prisma.fitnessSchedule.findUnique({
      where: {
        id,
      },
      include: {
        user: true,
        season: true,
        team: true,
        injuries: true,
      },
    });
    return await this.mapper.toDomain(fitnessSchedule);
  }

  async findByIds(ids: string[]): Promise<FitnessSchedule[]> {
    const fitnessSchedules = await this.prisma.fitnessSchedule.findMany({
      where: {
        id: {
          in: ids,
        },
      },
      include: {
        user: true,
        season: true,
        team: true,
        injuries: true,
      },
    });
    return await Promise.all(
      fitnessSchedules.map((fitnessSchedule) =>
        this.mapper.toDomain(fitnessSchedule),
      ),
    );
  }

  async findByUserId(userId: string): Promise<FitnessSchedule[]> {
    const fitnessSchedules = await this.prisma.fitnessSchedule.findMany({
      where: {
        userId,
      },
      include: {
        user: true,
        season: true,
        team: true,
        injuries: true,
      },
    });
    return await Promise.all(
      fitnessSchedules.map((fitnessSchedule) =>
        this.mapper.toDomain(fitnessSchedule),
      ),
    );
  }

  async delete(id: string): Promise<void> {
    await this.prisma.fitnessSchedule.delete({
      where: {
        id,
      },
    });
  }

  async deleteByIds(ids: string[]): Promise<void> {
    await this.prisma.fitnessSchedule.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async deleteFitnessScheduleDocuments(
    id: string,
    documents: string[],
  ): Promise<void> {
    await this.prisma.fitnessSchedule.update({
      where: { id },
      data: {
        documents,
      },
    });
  }

  private buildWhereClause(query: any, currentUser: CurrentUser) {
    const { name, description, from, to, season, team, user } = query;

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

    if (description) {
      whereClause.description = {
        contains: description,
        mode: 'insensitive',
      };
    }

    if (name) {
      console.log(name);
      whereClause.OR = [
        {
          name: {
            contains: name,
            mode: 'insensitive',
          },
        },
        {
          description: {
            contains: name,
            mode: 'insensitive',
          },
        },
        {
          user: {
            name: {
              contains: name,
              mode: 'insensitive',
            },
          },
        },
        {
          user: {
            arabicName: {
              contains: name,
              mode: 'insensitive',
            },
          },
        },
      ];
    }

    if (user) {
      whereClause.user = {
        name: {
          contains: user,
          mode: 'insensitive',
        },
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
