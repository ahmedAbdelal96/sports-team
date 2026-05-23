import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { Cache } from 'cache-manager';
import { endOfDay, startOfDay } from 'date-fns';
import { buildOrderBy, getPagination } from 'src/utils/pagination';
import { PrismaService } from '../../database/prisma.service';
import { Season } from '../domain/season.entity';
import { ISeasonRepository } from '../domain/season.repository.interface';
import { SeasonMapper } from './season.mapper';

@Injectable()
export class SeasonRepository implements ISeasonRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: SeasonMapper,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  async create(season: Season): Promise<Season> {
    const mapped = await this.mapper.toPrisma(season);
    const createdSeason = await this.prisma.season.create({
      data: {
        ...mapped,
      },
    });
    return this.mapper.toDomain(createdSeason);
  }

  async findCurrentSeason(): Promise<Season | null> {
    const currentSeason = await this.prisma.season.findFirst({
      where: {
        startDate: { lte: new Date() },
        endDate: { gte: new Date() },
      },
    });
    return this.mapper.toDomain(currentSeason);
  }

  async update(id: string, season: Partial<Season>): Promise<Season> {
    const mapped = await this.mapper.toPrisma(season as Season);
    const updatedSeason = await this.prisma.season.update({
      where: { id },
      data: {
        ...mapped,
      },
    });
    return this.mapper.toDomain(updatedSeason);
  }

  async findAll(query: any) {
    const { limit, skip } = getPagination(query.page, query.per_page);
    const orderBy = buildOrderBy(query);
    const where = this.buildWhereClause(query);
    const [seasons, total] = await this.prisma.$transaction([
      this.prisma.season.findMany({
        skip: skip || undefined,
        take: limit || undefined,
        where,
        orderBy,
      }),
      this.prisma.season.count({ where }),
    ]);

    const pageCount = Math.ceil(total / limit);

    return {
      data: await Promise.all(
        seasons.map((season) => this.mapper.toDomain(season)),
      ),
      pageCount,
    };
  }

  async findById(id: string): Promise<Season | null> {
    const season = await this.prisma.season.findUnique({
      where: {
        id,
      },
    });
    return await this.mapper.toDomain(season);
  }

  async findByName(name: string): Promise<Season | null> {
    const season = await this.prisma.season.findUnique({
      where: {
        name,
      },
    });
    return await this.mapper.toDomain(season);
  }

  async findByIds(ids: string[]): Promise<Season[]> {
    const seasons = await this.prisma.season.findMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
    return await Promise.all(
      seasons.map((season) => this.mapper.toDomain(season)),
    );
  }

  async findBetweenDates(startDate: Date, endDate: Date): Promise<Season[]> {
    const seasons = await this.prisma.season.findMany({
      where: {
        AND: [
          { startDate: { lte: endDate } }, // starts before or at the input's end
          { endDate: { gte: startDate } }, // ends after or at the input's start
        ],
      },
    });

    return await Promise.all(
      seasons.map((season) => this.mapper.toDomain(season)),
    );
  }

  async canDeleteSeason(seasonId: string): Promise<boolean> {
    const dependentCounts = await this.prisma.season.findUnique({
      where: { id: seasonId },
      select: {
        attendances: { select: { id: true }, take: 1 },
        penalties: { select: { id: true }, take: 1 },
        injuries: { select: { id: true }, take: 1 },
        timeTables: { select: { id: true }, take: 1 },
        trainingSessions: { select: { id: true }, take: 1 },
        camps: { select: { id: true }, take: 1 },
        regulations: { select: { id: true }, take: 1 },
        fitnessSchedules: { select: { id: true }, take: 1 },
        matches: { select: { id: true }, take: 1 },
        Contract: { select: { id: true }, take: 1 },
        League: { select: { id: true }, take: 1 },
      },
    });

    if (!dependentCounts) {
      throw new Error('Season not found');
    }
    const hasDependencies = Object.values(dependentCounts).some(
      (arr: { id: string }[]) => arr.length > 0,
    );
    return !hasDependencies;
  }

  async delete(id: string): Promise<void> {
    const season = await this.prisma.season.delete({
      where: {
        id,
      },
    });
  }

  async deleteByIds(ids: string[]): Promise<void> {
    await this.prisma.season.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  private buildWhereClause(query: { name: string; from: string; to: string }) {
    const { name, from, to } = query;

    const whereClause: any = {};

    // Name condition
    if (name) {
      whereClause.name = {
        contains: name,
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
