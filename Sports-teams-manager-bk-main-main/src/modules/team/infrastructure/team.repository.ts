import { Injectable } from '@nestjs/common';
import { PermissionsEnum } from 'src/enums/permissions.enum';
import { CurrentUser } from 'src/types/current-user.interface';
import { buildOrderBy, getPagination } from 'src/utils/pagination';
import { PrismaService } from '../../database/prisma.service';
import { Team } from '../domain/team.entity';
import { ITeamRepository } from '../domain/team.repository.interface';
import { TeamMapper } from './team.mapper';

@Injectable()
export class TeamRepository implements ITeamRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: TeamMapper,
  ) {}

  async create(team: Team): Promise<Team> {
    const mapped = await this.mapper.toPrisma(team);
    const createdTeam = await this.prisma.team.create({
      data: {
        ...mapped,
      },
    });
    return await this.mapper.toDomain(createdTeam);
  }

  async update(id: string, team: Partial<Team>): Promise<Team> {
    const mapped = await this.mapper.toPrisma(team as Team);
    const updatedTeam = await this.prisma.team.update({
      where: { id },
      data: {
        ...mapped,
      },
    });
    return await this.mapper.toDomain(updatedTeam);
  }

  async findAll(query: any, currentUser: CurrentUser) {
    const { limit, skip } = getPagination(query.page, query.per_page);
    const orderBy = buildOrderBy(query);
    const where = this.buildWhereClause(query, currentUser);
    const [teams, total] = await this.prisma.$transaction([
      this.prisma.team.findMany({
        skip: skip || undefined,
        take: limit || undefined,
        where,
        orderBy,
        include: {
          users: true,
          sport: true,
          club: true,
        },
      }),
      this.prisma.team.count({ where }),
    ]);

    const pageCount = Math.ceil(total / limit);

    return {
      data: await Promise.all(teams.map((team) => this.mapper.toDomain(team))),
      pageCount,
    };
  }

  async findById(id: string): Promise<Team | null> {
    const team = await this.prisma.team.findUnique({
      where: {
        id,
      },
      include: {
        users: true,
        sport: true,
        club: true,
        Attendance: true,
        fitnessSchedules: true,
        injuries: true,
        matches: true,
        penalties: true,
        trainingSessions: true,
        timeTables: true,
        camps: true,
        regulations: true,
        leagues: true,
      },
    });
    return await this.mapper.toDomain(team);
  }

  async findByIds(ids: string[]): Promise<Team[]> {
    const teams = await this.prisma.team.findMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
    return await Promise.all(teams.map((team) => this.mapper.toDomain(team)));
  }

  async findByName(name: string, clubId: string): Promise<Team | null> {
    const team = await this.prisma.team.findUnique({
      where: { clubId_name: { clubId, name } },
    });
    return await this.mapper.toDomain(team);
  }

  async canDeleteTeam(teamId: string): Promise<boolean> {
    const dependentCounts = await this.prisma.team.findUnique({
      where: { id: teamId },
      select: {
        users: { select: { id: true }, take: 1 },
      },
    });

    if (!dependentCounts) {
      throw new Error('Team not found');
    }

    const hasDependencies = Object.values(dependentCounts).some(
      (arr: { id: string }[]) => arr.length > 0,
    );
    return !hasDependencies;
  }

  async delete(id: string): Promise<void> {
    const team = await this.prisma.team.delete({
      where: {
        id,
      },
    });
  }

  async deleteByIds(ids: string[]): Promise<void> {
    await this.prisma.team.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async deleteTeamLogo(id: string): Promise<void> {
    await this.prisma.team.update({
      where: { id },
      data: { logo: null },
    });
  }

  private buildWhereClause(
    query: { name: string; userId: string },
    currentUser: CurrentUser,
  ) {
    const { name, userId } = query;
    const whereClause: any = {};

    if (
      currentUser.permissions.some(
        (permission) => permission === PermissionsEnum.owners_permissions,
      )
    ) {
    } else {
      whereClause.users = {
        some: {
          id: currentUser.id,
        },
      };
    }

    if (userId) {
      whereClause.users = {
        some: {
          id: userId,
        },
      };
    }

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
