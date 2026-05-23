import { Injectable } from '@nestjs/common';
import { ResultType } from '@prisma/client';
import { endOfDay, startOfDay } from 'date-fns';
import { CurrentUser } from 'src/types/current-user.interface';
import { buildOrderBy, getPagination } from 'src/utils/pagination';
import { PrismaService } from '../../database/prisma.service';
import { Match } from '../domain/match.entity';
import { IMatchRepository } from '../domain/match.repository.interface';
import { MatchMapper } from './match.mapper';

@Injectable()
export class MatchRepository implements IMatchRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: MatchMapper,
  ) {}

  async create(match: Match): Promise<Match> {
    const mapped = await this.mapper.toPrisma(match);
    const { mainPlayersIds, subPlayersIds, administrativesIds, ...rest } =
      mapped;
    const createdMatch = await this.prisma.match.create({
      data: {
        ...rest,
        mainPlayers: mapped.mainPlayersIds?.length
          ? {
              connect: mapped.mainPlayersIds.map((id: string) => ({ id })),
            }
          : undefined,
        subPlayers: mapped.subPlayersIds?.length
          ? {
              connect: mapped.subPlayersIds.map((id: string) => ({ id })),
            }
          : undefined,
        administratives: mapped.administrativesIds?.length
          ? {
              connect: mapped.administrativesIds.map((id: string) => ({ id })),
            }
          : undefined,
      },
      include: {
        team: true,
        season: true,
        hall: true,
        injuries: true,
        penalties: true,
        league: true,
        mainPlayers: true,
        subPlayers: true,
        administratives: true,
      },
    });

    return await this.mapper.toDomain(createdMatch);
  }

  async update(id: string, match: Partial<Match>): Promise<Match> {
    const mapped = await this.mapper.toPrisma(match as Match);
    const { mainPlayersIds, subPlayersIds, administrativesIds, ...rest } =
      mapped;
    const updatedMatch = await this.prisma.match.update({
      where: { id },
      data: {
        ...rest,
        mainPlayers: mainPlayersIds?.length
          ? {
              set: mainPlayersIds.map((id: string) => ({ id })),
            }
          : undefined,
        subPlayers: subPlayersIds?.length
          ? {
              set: subPlayersIds.map((id: string) => ({ id })),
            }
          : undefined,
        administratives: administrativesIds?.length
          ? {
              set: administrativesIds.map((id: string) => ({ id })),
            }
          : undefined,
      },
      include: {
        team: true,
        season: true,
        hall: true,
        injuries: true,
        penalties: true,
        league: true,
        mainPlayers: true,
        subPlayers: true,
        administratives: true,
      },
    });
    return await this.mapper.toDomain(updatedMatch);
  }

  async findAll(query: any, currentUser: CurrentUser) {
    const { limit, skip } = getPagination(query.page, query.per_page);
    const orderBy = buildOrderBy(query);
    const where = this.buildWhereClause(query, currentUser);
    const [matches, total, winCount, loseCount, drawCount] =
      await this.prisma.$transaction([
        this.prisma.match.findMany({
          skip: skip || undefined,
          take: limit || undefined,
          where,
          orderBy,
          include: {
            team: true,
            season: true,
            hall: true,
            injuries: true,
            penalties: true,
            league: true,
            mainPlayers: {
              include: {
                profile: {
                  select: {
                    tshirtNumber: true,
                  },
                },
              },
            },
            subPlayers: {
              include: {
                profile: {
                  select: {
                    tshirtNumber: true,
                  },
                },
              },
            },
            administratives: {
              include: {
                profile: {
                  select: {
                    tshirtNumber: true,
                  },
                },
              },
            },
          },
        }),
        this.prisma.match.count({ where }),
        this.prisma.match.count({
          where: { ...where, resultType: ResultType.WIN },
        }),
        this.prisma.match.count({
          where: { ...where, resultType: ResultType.LOSE },
        }),
        this.prisma.match.count({
          where: { ...where, resultType: ResultType.DRAW },
        }),
      ]);

    const pageCount = Math.ceil(total / limit);

    return {
      data: await Promise.all(
        matches.map((match) => this.mapper.toDomain(match)),
      ),
      pageCount,
      winCount,
      loseCount,
      drawCount,
      totalCount: total,
    };
  }

  async findById(id: string): Promise<Match | null> {
    const match = await this.prisma.match.findUnique({
      where: {
        id,
      },
      include: {
        team: true,
        season: true,
        hall: true,
        injuries: true,
        penalties: true,
        league: true,
        mainPlayers: {
          include: {
            profile: {
              select: {
                tshirtNumber: true,
              },
            },
          },
        },
        subPlayers: {
          include: {
            profile: {
              select: {
                tshirtNumber: true,
              },
            },
          },
        },
        administratives: {
          include: {
            profile: {
              select: {
                tshirtNumber: true,
              },
            },
          },
        },
      },
    });
    return await this.mapper.toDomain(match);
  }

  async findByIds(ids: string[]): Promise<Match[]> {
    const matches = await this.prisma.match.findMany({
      where: {
        id: {
          in: ids,
        },
      },
      include: {
        team: true,
        season: true,
        hall: true,
        injuries: true,
        penalties: true,
        mainPlayers: true,
        subPlayers: true,
        administratives: true,
      },
    });
    return await Promise.all(
      matches.map((match) => this.mapper.toDomain(match)),
    );
  }

  async delete(id: string): Promise<void> {
    const match = await this.prisma.match.delete({
      where: {
        id,
      },
    });
  }

  async deleteByIds(ids: string[]): Promise<void> {
    await this.prisma.match.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async deleteMatchDocuments(id: string, documents: string[]): Promise<void> {
    await this.prisma.match.update({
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
