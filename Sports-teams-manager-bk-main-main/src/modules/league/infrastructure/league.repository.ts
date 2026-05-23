import { Injectable } from '@nestjs/common';
import { endOfDay, startOfDay } from 'date-fns';
import { CurrentUser } from 'src/types/current-user.interface';
import { buildOrderBy, getPagination } from 'src/utils/pagination';
import { PrismaService } from '../../database/prisma.service';
import { League } from '../domain/league.entity';
import { ILeagueRepository } from '../domain/league.repository.interface';
import { LeagueMapper } from './league.mapper';

@Injectable()
export class LeagueRepository implements ILeagueRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: LeagueMapper,
  ) {}

  async create(league: League): Promise<League> {
    const mapped = await this.mapper.toPrisma(league);
    const createdLeague = await this.prisma.league.create({
      data: {
        ...mapped,
      },
      include: {
        team: true,
        season: true,
        matches: true,
      },
    });
    return await this.mapper.toDomain(createdLeague);
  }

  async update(id: string, league: Partial<League>): Promise<League> {
    const mapped = await this.mapper.toPrisma(league as League);
    const updatedLeague = await this.prisma.league.update({
      where: { id },
      data: {
        ...mapped,
      },
      include: {
        team: true,
        season: true,
        matches: true,
      },
    });
    return await this.mapper.toDomain(updatedLeague);
  }

  async findAll(query: any, currentUser: CurrentUser) {
    const { limit, skip } = getPagination(query.page, query.per_page);
    const orderBy = buildOrderBy(query);
    const where = this.buildWhereClause(query, currentUser);
    const [leagues, total, localCount, globalCount] =
      await this.prisma.$transaction([
        this.prisma.league.findMany({
          skip: skip || undefined,
          take: limit || undefined,
          where,
          orderBy,
          include: {
            team: true,
            season: true,
            matches: true,
          },
        }),
        this.prisma.league.count({ where }),
        this.prisma.league.count({
          where: {
            ...where,
            location: 'LOCAL',
          },
        }),
        this.prisma.league.count({
          where: {
            ...where,
            location: 'GLOBAL',
          },
        }),
      ]);

    const pageCount = Math.ceil(total / limit);

    return {
      data: await Promise.all(
        leagues.map((league) => this.mapper.toDomain(league)),
      ),
      pageCount,
      localCount,
      globalCount,
    };
  }

  async findById(id: string): Promise<League | null> {
    const league = await this.prisma.league.findUnique({
      where: {
        id,
      },
      include: {
        team: true,
        season: true,
        matches: true,
      },
    });
    return await this.mapper.toDomain(league);
  }

  async findByIds(ids: string[]): Promise<League[]> {
    const leagues = await this.prisma.league.findMany({
      where: {
        id: {
          in: ids,
        },
      },
      include: {
        team: true,
        season: true,
        matches: true,
      },
    });
    return await Promise.all(
      leagues.map((league) => this.mapper.toDomain(league)),
    );
  }

  async delete(id: string): Promise<void> {
    const league = await this.prisma.league.delete({
      where: {
        id,
      },
    });
  }

  async deleteByIds(ids: string[]): Promise<void> {
    await this.prisma.league.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async canDelete(id: string): Promise<boolean> {
    const league = await this.prisma.league.findUnique({
      where: { id },
      include: {
        matches: true,
      },
    });
    return league.matches.length === 0;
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
