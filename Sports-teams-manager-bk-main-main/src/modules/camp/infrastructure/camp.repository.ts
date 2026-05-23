import { Injectable } from '@nestjs/common';
import { endOfDay, startOfDay } from 'date-fns';
import { CurrentUser } from 'src/types/current-user.interface';
import { buildOrderBy, getPagination } from 'src/utils/pagination';
import { PrismaService } from '../../database/prisma.service';
import { Camp, CampTrainings } from '../domain/camp.entity';
import { ICampRepository } from '../domain/camp.repository.interface';
import { CampTrainingMapper } from './camp-training.mapper';
import { CampMapper } from './camp.mapper';

@Injectable()
export class CampRepository implements ICampRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: CampMapper,
    private readonly campTrainingMapper: CampTrainingMapper,
  ) {}

  async create(camp: Camp): Promise<Camp> {
    const mapped = await this.mapper.toPrisma(camp);
    const createdCamp = await this.prisma.camp.create({
      data: {
        ...mapped,
      },
      include: {
        team: true,
        season: true,
        injuries: true,
        campTrainings: true,
        attendances: true,
      },
    });
    return await this.mapper.toDomain(createdCamp);
  }

  async update(id: string, camp: Partial<Camp>): Promise<Camp> {
    const mapped = await this.mapper.toPrisma(camp as Camp);
    const updatedCamp = await this.prisma.camp.update({
      where: { id },
      data: {
        ...mapped,
      },
      include: {
        team: true,
        season: true,
        injuries: true,
        campTrainings: true,
        attendances: true,
      },
    });
    return await this.mapper.toDomain(updatedCamp);
  }

  async findAll(query: any, currentUser: CurrentUser) {
    const { limit, skip } = getPagination(query.page, query.per_page);
    const orderBy = buildOrderBy(query);
    const where = this.buildWhereClause(query, currentUser);
    const [camps, total] = await this.prisma.$transaction([
      this.prisma.camp.findMany({
        skip: skip || undefined,
        take: limit || undefined,
        where,
        orderBy,
        include: {
          team: true,
          season: true,
          injuries: true,
          campTrainings: true,
          attendances: true,
        },
      }),
      this.prisma.camp.count({ where }),
    ]);

    const pageCount = Math.ceil(total / limit);

    return {
      data: await Promise.all(camps.map((camp) => this.mapper.toDomain(camp))),
      pageCount,
    };
  }

  async findById(id: string): Promise<Camp | null> {
    const camp = await this.prisma.camp.findUnique({
      where: {
        id,
      },
      include: {
        team: true,
        season: true,
      },
    });
    return await this.mapper.toDomain(camp);
  }

  async findByIds(ids: string[]): Promise<Camp[]> {
    const camps = await this.prisma.camp.findMany({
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
    return await Promise.all(camps.map((camp) => this.mapper.toDomain(camp)));
  }

  async findByTeamId(teamId: string): Promise<Camp[]> {
    const camps = await this.prisma.camp.findMany({
      where: {
        teamId,
      },
      include: {
        team: true,
        season: true,
        injuries: true,
        campTrainings: true,
        attendances: true,
      },
    });
    return await Promise.all(camps.map((camp) => this.mapper.toDomain(camp)));
  }
  async delete(id: string): Promise<void> {
    const camp = await this.prisma.camp.delete({
      where: {
        id,
      },
    });
  }

  async deleteByIds(ids: string[]): Promise<void> {
    await this.prisma.camp.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async deleteCampDocuments(id: string, documents: string[]): Promise<void> {
    await this.prisma.camp.update({
      where: { id },
      data: {
        documents,
      },
    });
  }

  async createCampTrainings(
    campTrainings: CampTrainings,
  ): Promise<CampTrainings> {
    const mapped = await this.campTrainingMapper.toPrisma(campTrainings);
    const createdCampTrainings = await this.prisma.campTrainings.create({
      data: {
        ...mapped,
      },
      include: {
        camp: true,
      },
    });
    return await this.campTrainingMapper.toDomain(createdCampTrainings);
  }

  async updateCampTrainings(
    id: string,
    campTrainings: Partial<CampTrainings>,
  ): Promise<CampTrainings> {
    const mapped = await this.campTrainingMapper.toPrisma(
      campTrainings as CampTrainings,
    );
    const updatedCampTrainings = await this.prisma.campTrainings.update({
      where: { id },
      data: {
        ...mapped,
      },
      include: {
        camp: true,
      },
    });
    return await this.campTrainingMapper.toDomain(updatedCampTrainings);
  }

  async deleteCampTrainings(ids: string[]): Promise<void> {
    await this.prisma.campTrainings.deleteMany({
      where: { id: { in: ids } },
    });
  }

  async findCampTrainingsByIds(ids: string[]): Promise<CampTrainings[]> {
    const campTrainings = await this.prisma.campTrainings.findMany({
      where: { id: { in: ids } },
      include: {
        camp: true,
      },
    });
    return await Promise.all(
      campTrainings.map((campTraining) =>
        this.campTrainingMapper.toDomain(campTraining),
      ),
    );
  }

  async findCampTrainingById(id: string): Promise<CampTrainings | null> {
    const campTraining = await this.prisma.campTrainings.findUnique({
      where: { id },
    });
    return await this.campTrainingMapper.toDomain(campTraining);
  }

  private buildWhereClause(query: any, currentUser: CurrentUser) {
    const { season, name, description, team, from, to } = query;

    const whereClause: any = {};

    if (query.team && query.team !== 'all-teams') {
      let teamIds = query.team.split('.').map((item: string) => item.trim());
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
