import { Injectable } from '@nestjs/common';
import { endOfDay, startOfDay } from 'date-fns';
import { CurrentUser } from 'src/types/current-user.interface';
import { buildOrderBy, getPagination } from 'src/utils/pagination';
import { PrismaService } from '../../database/prisma.service';
import { Penalty } from '../domain/penalty.entity';
import { IPenaltyRepository } from '../domain/penalty.repository.interface';
import { PenaltyMapper } from './penalty.mapper';

@Injectable()
export class PenaltyRepository implements IPenaltyRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: PenaltyMapper,
  ) {}

  async create(penalty: Penalty): Promise<Penalty> {
    const mapped = await this.mapper.toPrisma(penalty);
    const createdPenalty = await this.prisma.penalty.create({
      data: {
        ...mapped,
      },
      include: {
        user: true,
        issuedBy: true,
        season: true,
        match: true,
        team: true,
      },
    });
    return await this.mapper.toDomain(createdPenalty);
  }

  async update(id: string, penalty: Partial<Penalty>): Promise<Penalty> {
    const mapped = await this.mapper.toPrisma(penalty as Penalty);
    const updatedPenalty = await this.prisma.penalty.update({
      where: { id },
      data: {
        ...mapped,
      },
      include: {
        user: true,
        issuedBy: true,
        season: true,
        match: true,
        team: true,
      },
    });
    return await this.mapper.toDomain(updatedPenalty);
  }

  async findAll(query: any, currentUser: CurrentUser) {
    const { limit, skip } = getPagination(query.page, query.per_page);
    const orderBy = buildOrderBy(query);
    const where = this.buildWhereClause(query, currentUser);
    const [penalties, total, suspensions, warnings, fines] =
      await this.prisma.$transaction([
        this.prisma.penalty.findMany({
          skip: skip || undefined,
          take: limit || undefined,
          where,
          orderBy,
          include: {
            user: true,
            issuedBy: true,
            season: true,
            match: true,
            team: true,
          },
        }),
        this.prisma.penalty.count({ where }),
        this.prisma.penalty.count({ where: { penaltyType: 'SUSPENSIONS' } }),
        this.prisma.penalty.count({ where: { penaltyType: 'WARNING' } }),
        this.prisma.penalty.count({ where: { penaltyType: 'FINES' } }),
      ]);

    const pageCount = Math.ceil(total / limit);

    return {
      data: await Promise.all(
        penalties.map((penalty) => this.mapper.toDomain(penalty)),
      ),
      pageCount,
      suspensions,
      warnings,
      fines,
    };
  }

  async findById(id: string): Promise<Penalty | null> {
    const penalty = await this.prisma.penalty.findUnique({
      where: {
        id,
      },
      include: {
        user: true,
        issuedBy: true,
        season: true,
        match: true,
        team: true,
      },
    });
    return await this.mapper.toDomain(penalty);
  }

  async findByIds(ids: string[]): Promise<Penalty[]> {
    const penalties = await this.prisma.penalty.findMany({
      where: {
        id: {
          in: ids,
        },
      },
      include: {
        user: true,
        issuedBy: true,
        season: true,
        match: true,
        team: true,
      },
    });
    return await Promise.all(
      penalties.map((penalty) => this.mapper.toDomain(penalty)),
    );
  }

  async findByUserId(userId: string): Promise<Penalty[]> {
    const penalties = await this.prisma.penalty.findMany({
      where: {
        userId,
      },
      include: {
        user: true,
        issuedBy: true,
        season: true,
        match: true,
      },
    });
    return await Promise.all(
      penalties.map((penalty) => this.mapper.toDomain(penalty)),
    );
  }
  async delete(id: string): Promise<void> {
    const penalty = await this.prisma.penalty.delete({
      where: {
        id,
      },
    });
  }

  async deleteByIds(ids: string[]): Promise<void> {
    await this.prisma.penalty.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async deletePenaltyDocuments(id: string, documents: string[]): Promise<void> {
    await this.prisma.penalty.update({
      where: { id },
      data: {
        documents,
      },
    });
  }

  private buildWhereClause(query: any, currentUser: CurrentUser) {
    const { reason, type, name, from, to, season, team, userId } = query;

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
      whereClause.OR = [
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
        {
          reason: {
            contains: name,
            mode: 'insensitive',
          },
        },
        {
          issuedBy: {
            name: {
              contains: name,
              mode: 'insensitive',
            },
          },
        },
        {
          playground: {
            contains: name,
            mode: 'insensitive',
          },
        },
      ];

      whereClause.issuedBy = {
        name: {
          contains: name,
          mode: 'insensitive',
        },
      };
    }

    if (type) {
      console.log(type);
      const typeList = type.split('.');
      whereClause.penaltyType = {
        in: typeList,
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

    if (userId) {
      whereClause.userId = userId;
    }

    return whereClause;
  }
}
