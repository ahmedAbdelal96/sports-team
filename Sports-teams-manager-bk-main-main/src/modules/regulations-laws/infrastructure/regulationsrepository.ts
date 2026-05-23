import { Injectable } from '@nestjs/common';
import { endOfDay, startOfDay } from 'date-fns';
import { CurrentUser } from 'src/types/current-user.interface';
import { buildOrderBy, getPagination } from 'src/utils/pagination';
import { PrismaService } from '../../database/prisma.service';
import { RegulationsAndLaws } from '../domain/regulations.entity';
import { IRegulationsAndLawsRepository } from '../domain/regulations.repository.interface';
import { RegulationsAndLawsMapper } from './regulations.mapper';

@Injectable()
export class RegulationsAndLawsRepository
  implements IRegulationsAndLawsRepository
{
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: RegulationsAndLawsMapper,
  ) {}

  async create(
    regulationsAndLaws: RegulationsAndLaws,
  ): Promise<RegulationsAndLaws> {
    const mapped = await this.mapper.toPrisma(regulationsAndLaws);
    const createdRegulationsAndLaws =
      await this.prisma.regulationsAndLaws.create({
        data: {
          ...mapped,
        },
        include: {
          team: true,
          season: true,
        },
      });
    return await this.mapper.toDomain(createdRegulationsAndLaws);
  }

  async update(
    id: string,
    regulationsAndLaws: Partial<RegulationsAndLaws>,
  ): Promise<RegulationsAndLaws> {
    const mapped = await this.mapper.toPrisma(
      regulationsAndLaws as RegulationsAndLaws,
    );
    const updatedRegulationsAndLaws =
      await this.prisma.regulationsAndLaws.update({
        where: { id },
        data: {
          ...mapped,
        },
        include: {
          team: true,
          season: true,
        },
      });
    return await this.mapper.toDomain(updatedRegulationsAndLaws);
  }

  async findAll(query: any, currentUser: CurrentUser) {
    const { limit, skip } = getPagination(query.page, query.per_page);
    const orderBy = buildOrderBy(query);
    const where = this.buildWhereClause(query, currentUser);
    const [regulationsAndLaws, total] = await this.prisma.$transaction([
      this.prisma.regulationsAndLaws.findMany({
        skip: skip || undefined,
        take: limit || undefined,
        where,
        orderBy,
        include: {
          team: true,
          season: true,
        },
      }),
      this.prisma.regulationsAndLaws.count({ where }),
    ]);

    const pageCount = Math.ceil(total / limit);

    return {
      data: await Promise.all(
        regulationsAndLaws.map((regulationsAndLaws) =>
          this.mapper.toDomain(regulationsAndLaws),
        ),
      ),
      pageCount,
    };
  }

  async findById(id: string): Promise<RegulationsAndLaws | null> {
    const regulationsAndLaws = await this.prisma.regulationsAndLaws.findUnique({
      where: {
        id,
      },
      include: {
        team: true,
        season: true,
      },
    });
    return await this.mapper.toDomain(regulationsAndLaws);
  }

  async findByIds(ids: string[]): Promise<RegulationsAndLaws[]> {
    const regulationsAndLaws = await this.prisma.regulationsAndLaws.findMany({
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
      regulationsAndLaws.map((regulationsAndLaws) =>
        this.mapper.toDomain(regulationsAndLaws),
      ),
    );
  }

  async delete(id: string): Promise<void> {
    const regulationsAndLaws = await this.prisma.regulationsAndLaws.delete({
      where: {
        id,
      },
    });
  }

  async deleteByIds(ids: string[]): Promise<void> {
    await this.prisma.regulationsAndLaws.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async deleteRegulationsAndLawsDocuments(
    id: string,
    documents: string[],
  ): Promise<void> {
    await this.prisma.regulationsAndLaws.update({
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
      ];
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
