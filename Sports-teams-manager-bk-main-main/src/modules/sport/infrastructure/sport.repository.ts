import { Injectable } from '@nestjs/common';
import { buildOrderBy, getPagination } from 'src/utils/pagination';
import { PrismaService } from '../../database/prisma.service';
import { Sport } from '../domain/sport.entity';
import { ISportRepository } from '../domain/sport.repository.interface';
import { SportMapper } from './sport.mapper';

@Injectable()
export class SportRepository implements ISportRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: SportMapper,
  ) {}

  async create(sport: Sport): Promise<Sport> {
    const mapped = await this.mapper.toPrisma(sport);
    const createdSport = await this.prisma.sport.create({
      data: {
        ...mapped,
      },
    });
    return await this.mapper.toDomain(createdSport);
  }

  async update(id: string, sport: Partial<Sport>): Promise<Sport> {
    const mapped = await this.mapper.toPrisma(sport as Sport);
    const updatedSport = await this.prisma.sport.update({
      where: { id },
      data: {
        ...mapped,
      },
    });
    return await this.mapper.toDomain(updatedSport);
  }

  async findAll(query: any) {
    const { limit, skip } = getPagination(query.page, query.per_page);
    const orderBy = buildOrderBy(query);
    const where = this.buildWhereClause(query);
    const [sports, total] = await this.prisma.$transaction([
      this.prisma.sport.findMany({
        skip: skip || undefined,
        take: limit || undefined,
        where,
        orderBy,
        include: {
          teams: {
            select: {
              id: true,
              name: true,
              logo: true,
              club: {
                select: {
                  id: true,
                  name: true,
                  logo: true,
                },
              },
            },
          },
        },
      }),
      this.prisma.sport.count({ where }),
    ]);

    const pageCount = Math.ceil(total / limit);

    return {
      data: await Promise.all(
        sports.map((sport) => this.mapper.toDomain(sport)),
      ),
      pageCount,
    };
  }

  async findById(id: string): Promise<Sport | null> {
    const sport = await this.prisma.sport.findUnique({
      where: {
        id,
      },
    });
    return await this.mapper.toDomain(sport);
  }

  async findByIds(ids: string[]): Promise<Sport[]> {
    const sports = await this.prisma.sport.findMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
    return await Promise.all(
      sports.map((sport) => this.mapper.toDomain(sport)),
    );
  }

  async findByName(name: string): Promise<Sport | null> {
    const sport = await this.prisma.sport.findUnique({
      where: { name },
    });
    return await this.mapper.toDomain(sport);
  }

  async canDeleteSport(sportId: string): Promise<boolean> {
    const dependentCounts = await this.prisma.sport.findUnique({
      where: { id: sportId },
      select: {
        clubs: { select: { id: true }, take: 1 },
        teams: { select: { id: true }, take: 1 },
      },
    });

    if (!dependentCounts) {
      throw new Error('Sport not found');
    }

    const hasDependencies = Object.values(dependentCounts).some(
      (arr: { id: string }[]) => arr.length > 0,
    );
    return !hasDependencies;
  }

  async delete(id: string): Promise<void> {
    const sport = await this.prisma.sport.delete({
      where: {
        id,
      },
    });
  }

  async deleteByIds(ids: string[]): Promise<void> {
    await this.prisma.sport.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async deleteSportLogo(id: string): Promise<void> {
    await this.prisma.sport.update({
      where: { id },
      data: { logo: null },
    });
  }

  private buildWhereClause(query: { name: string }) {
    const { name } = query;

    const whereClause: any = {};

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
          arabicName: {
            contains: name,
            mode: 'insensitive',
          },
        },
      ];
    }

    return whereClause;
  }
}
