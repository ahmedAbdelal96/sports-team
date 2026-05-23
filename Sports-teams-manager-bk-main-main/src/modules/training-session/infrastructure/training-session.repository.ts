import { Injectable } from '@nestjs/common';
import { endOfDay, startOfDay } from 'date-fns';
import { CurrentUser } from 'src/types/current-user.interface';
import { buildOrderBy, getPagination } from 'src/utils/pagination';
import { PrismaService } from '../../database/prisma.service';
import { TrainingSession } from '../domain/training-session.entity';
import { ITrainingSessionRepository } from '../domain/training-session.repository.interface';
import { TrainingSessionMapper } from './training-session.mapper';

@Injectable()
export class TrainingSessionRepository implements ITrainingSessionRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: TrainingSessionMapper,
  ) {}

  async create(trainingSession: TrainingSession): Promise<TrainingSession> {
    const mapped = await this.mapper.toPrisma(trainingSession);
    const createdTrainingSession = await this.prisma.trainingSession.create({
      data: {
        ...mapped,
      },
      include: {
        team: true,
        season: true,
        hall: true,
        injuries: true,
        attendance: true,
      },
    });
    return await this.mapper.toDomain(createdTrainingSession);
  }

  async update(
    id: string,
    trainingSession: Partial<TrainingSession>,
  ): Promise<TrainingSession> {
    const mapped = await this.mapper.toPrisma(
      trainingSession as TrainingSession,
    );
    const updatedTrainingSession = await this.prisma.trainingSession.update({
      where: { id },
      data: {
        ...mapped,
      },
      include: {
        team: true,
        season: true,
        hall: true,
        injuries: true,
        attendance: true,
      },
    });
    return await this.mapper.toDomain(updatedTrainingSession);
  }

  async findAll(query: any, currentUser: CurrentUser) {
    const { limit, skip } = getPagination(query.page, query.per_page);
    const orderBy = buildOrderBy(query);
    const where = this.buildWhereClause(query, currentUser);
    const [trainingSessions, total] = await this.prisma.$transaction([
      this.prisma.trainingSession.findMany({
        skip: skip || undefined,
        take: limit || undefined,
        where,
        orderBy,
        include: {
          team: true,
          season: true,
          hall: true,
        },
      }),
      this.prisma.trainingSession.count({ where }),
    ]);

    const pageCount = Math.ceil(total / limit);

    return {
      data: await Promise.all(
        trainingSessions.map((trainingSession) =>
          this.mapper.toDomain(trainingSession),
        ),
      ),
      pageCount,
    };
  }

  async findById(id: string): Promise<TrainingSession | null> {
    const trainingSession = await this.prisma.trainingSession.findUnique({
      where: {
        id,
      },
      include: {
        team: true,
        season: true,
        hall: true,
      },
    });
    return await this.mapper.toDomain(trainingSession);
  }

  async findByIds(ids: string[]): Promise<TrainingSession[]> {
    const trainingSessions = await this.prisma.trainingSession.findMany({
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
      trainingSessions.map((trainingSession) =>
        this.mapper.toDomain(trainingSession),
      ),
    );
  }

  async delete(id: string): Promise<void> {
    const trainingSession = await this.prisma.trainingSession.delete({
      where: {
        id,
      },
    });
  }

  async deleteByIds(ids: string[]): Promise<void> {
    await this.prisma.trainingSession.deleteMany({
      where: {
        id: {
          in: ids,
        },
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
