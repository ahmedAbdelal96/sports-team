import { Injectable } from '@nestjs/common';
import { endOfDay, startOfDay } from 'date-fns';
import { CurrentUser } from 'src/types/current-user.interface';
import { buildOrderBy, getPagination } from 'src/utils/pagination';
import { PrismaService } from '../../database/prisma.service';
import { Injury } from '../domain/injury.entity';
import { IInjuryRepository } from '../domain/injury.repository.interface';
import { InjuryMapper } from './injury.mapper';

@Injectable()
export class InjuryRepository implements IInjuryRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: InjuryMapper,
  ) {}

  async create(injury: Injury): Promise<Injury> {
    const mapped = await this.mapper.toPrisma(injury);
    const createdInjury = await this.prisma.injury.create({
      data: {
        ...mapped,
      },
      include: {
        user: true,
        season: true,
        match: true,
        trainingSession: true,
        fitnessSchedule: true,
        camp: true,
        team: true,
      },
    });
    return await this.mapper.toDomain(createdInjury);
  }

  async update(id: string, injury: Partial<Injury>): Promise<Injury> {
    const mapped = await this.mapper.toPrisma(injury as Injury);
    const updatedInjury = await this.prisma.injury.update({
      where: { id },
      data: {
        ...mapped,
      },
      include: {
        user: true,
        season: true,
        match: true,
        trainingSession: true,
        fitnessSchedule: true,
        camp: true,
        team: true,
      },
    });
    return await this.mapper.toDomain(updatedInjury);
  }

  async findAll(query: any, currentUser: CurrentUser) {
    const { limit, skip } = getPagination(query.page, query.per_page);
    const orderBy = buildOrderBy(query);
    const where = this.buildWhereClause(query, currentUser);
    const [injuries, total, minor, moderate, severe] =
      await this.prisma.$transaction([
        this.prisma.injury.findMany({
          skip: skip || undefined,
          take: limit || undefined,
          where,
          orderBy,
          include: {
            user: true,
            season: true,
            match: true,
            trainingSession: true,
            fitnessSchedule: true,
            camp: true,
            team: true,
          },
        }),
        this.prisma.injury.count({ where }),
        this.prisma.injury.count({ where: { severity: 'MINOR' } }),
        this.prisma.injury.count({ where: { severity: 'MODERATE' } }),
        this.prisma.injury.count({ where: { severity: 'SEVERE' } }),
      ]);

    const pageCount = Math.ceil(total / limit);

    return {
      data: await Promise.all(
        injuries.map((injury) => this.mapper.toDomain(injury)),
      ),
      pageCount,
      minor,
      moderate,
      severe,
    };
  }

  async findById(id: string): Promise<Injury | null> {
    const injury = await this.prisma.injury.findUnique({
      where: {
        id,
      },
      include: {
        user: true,
        season: true,
        match: true,
        trainingSession: true,
        fitnessSchedule: true,
        camp: true,
        team: true,
      },
    });
    return await this.mapper.toDomain(injury);
  }

  async findByIds(ids: string[]): Promise<Injury[]> {
    const injuries = await this.prisma.injury.findMany({
      where: {
        id: {
          in: ids,
        },
      },
      include: {
        user: true,
        season: true,
        match: true,
        trainingSession: true,
        fitnessSchedule: true,
        camp: true,
        team: true,
      },
    });
    return await Promise.all(
      injuries.map((injury) => this.mapper.toDomain(injury)),
    );
  }

  async findByUserId(userId: string): Promise<Injury[]> {
    const injuries = await this.prisma.injury.findMany({
      where: {
        userId,
      },
      include: {
        user: true,
        season: true,
        match: true,
        trainingSession: true,
        fitnessSchedule: true,
        camp: true,
        team: true,
      },
    });
    return await Promise.all(
      injuries.map((injury) => this.mapper.toDomain(injury)),
    );
  }

  async delete(id: string): Promise<void> {
    const injury = await this.prisma.injury.delete({
      where: {
        id,
      },
    });
  }

  async deleteByIds(ids: string[]): Promise<void> {
    await this.prisma.injury.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async deleteInjuryDocuments(id: string, documents: string[]): Promise<void> {
    await this.prisma.injury.update({
      where: { id },
      data: {
        documents,
      },
    });
  }

  private buildWhereClause(query: any, currentUser: CurrentUser) {
    const { season, name, from, to, severity, team } = query;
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

    if (severity) {
      const severityList = severity.split('.');
      whereClause.severity = {
        in: severityList,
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
      ];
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
