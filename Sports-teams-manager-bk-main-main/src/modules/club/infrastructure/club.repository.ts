import { Injectable } from '@nestjs/common';
import { buildOrderBy, getPagination } from 'src/utils/pagination';
import { PrismaService } from '../../database/prisma.service';
import { Club } from '../domain/club.entity';
import { IClubRepository } from '../domain/club.repository.interface';
import { ClubMapper } from './club.mapper';

@Injectable()
export class ClubRepository implements IClubRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: ClubMapper,
  ) {}

  async create(club: Club): Promise<Club> {
    const mapped = await this.mapper.toPrisma(club);
    const createdClub = await this.prisma.club.create({
      data: {
        ...mapped,
      },
    });
    return await this.mapper.toDomain(createdClub);
  }

  async update(id: string, club: Partial<Club>): Promise<Club> {
    const mapped = await this.mapper.toPrisma(club as Club);
    const updatedClub = await this.prisma.club.update({
      where: { id },
      data: {
        ...mapped,
      },
    });
    return await this.mapper.toDomain(updatedClub);
  }

  async findAll(query: any) {
    const { limit, skip } = getPagination(query.page, query.per_page);
    const orderBy = buildOrderBy(query);
    const where = this.buildWhereClause(query);
    const [clubs, total] = await this.prisma.$transaction([
      this.prisma.club.findMany({
        skip: skip || undefined,
        take: limit || undefined,
        where,
        orderBy,
        include: {
          teams: {
            include: {
              sport: true,
              users: true,
            },
          },
        },
      }),
      this.prisma.club.count({ where }),
    ]);

    const pageCount = Math.ceil(total / limit);

    return {
      data: await Promise.all(clubs.map((club) => this.mapper.toDomain(club))),
      pageCount,
    };
  }

  async findById(id: string): Promise<Club | null> {
    const club = await this.prisma.club.findUnique({
      where: {
        id,
      },
      include: {
        teams: {
          include: {
            sport: true,
            users: true,
          },
        },
      },
    });
    return await this.mapper.toDomain(club);
  }

  async findByIds(ids: string[]): Promise<Club[]> {
    const clubs = await this.prisma.club.findMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
    return await Promise.all(clubs.map((club) => this.mapper.toDomain(club)));
  }

  async findByName(name: string): Promise<Club | null> {
    const club = await this.prisma.club.findUnique({
      where: { name },
    });
    return await this.mapper.toDomain(club);
  }

  async canDeleteClub(clubId: string): Promise<boolean> {
    const dependentCounts = (await this.prisma.club.findUnique({
      where: { id: clubId },
      select: {
        teams: { select: { id: true }, take: 1 },
      },
    })) as { teams: { id: string }[] };

    if (!dependentCounts) {
      throw new Error('Club not found');
    }

    const hasDependencies = Object.values(dependentCounts).some(
      (arr) => arr.length > 0,
    );
    return !hasDependencies;
  }

  async delete(id: string): Promise<void> {
    const club = await this.prisma.club.delete({
      where: {
        id,
      },
    });
  }

  async deleteByIds(ids: string[]): Promise<void> {
    await this.prisma.club.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async deleteClubLogo(id: string): Promise<void> {
    await this.prisma.club.update({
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
