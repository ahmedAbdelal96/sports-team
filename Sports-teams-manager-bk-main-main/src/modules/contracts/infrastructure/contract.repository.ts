import { Injectable } from '@nestjs/common';
import { endOfDay, startOfDay } from 'date-fns';
import { CurrentUser } from 'src/types/current-user.interface';
import { buildOrderBy, getPagination } from 'src/utils/pagination';
import { PrismaService } from '../../database/prisma.service';
import { ContractPayment } from '../domain/contract-payment.entity';
import { Contract } from '../domain/contract.entity';
import { IContractRepository } from '../domain/contract.repository.interface';
import { ContractPaymentMapper } from './contract-payment.mapper';
import { ContractMapper } from './contract.mapper';

@Injectable()
export class ContractRepository implements IContractRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: ContractMapper,
    private readonly paymentMapper: ContractPaymentMapper,
  ) {}

  async create(contract: Contract): Promise<Contract> {
    const mapped = await this.mapper.toPrisma(contract);
    const createdContract = await this.prisma.contract.create({
      data: {
        ...mapped,
      },
      include: {
        user: true,
        team: true,
        season: true,
        contractPayments: true,
      },
    });
    return await this.mapper.toDomain(createdContract);
  }

  async update(id: string, contract: Partial<Contract>): Promise<Contract> {
    const mapped = await this.mapper.toPrisma(contract as Contract);
    const updatedContract = await this.prisma.contract.update({
      where: { id },
      data: {
        ...mapped,
      },
      include: {
        user: true,
        team: true,
        season: true,
        contractPayments: true,
      },
    });
    return await this.mapper.toDomain(updatedContract);
  }

  async findAll(query: any, currentUser: CurrentUser) {
    const { limit, skip } = getPagination(query.page, query.per_page);
    const orderBy = buildOrderBy(query);
    const where = this.buildWhereClause(query, currentUser);
    const [contracts, total] = await this.prisma.$transaction([
      this.prisma.contract.findMany({
        skip: skip || undefined,
        take: limit || undefined,
        where,
        orderBy,
        include: {
          user: true,
          team: true,
          season: true,
          contractPayments: true,
        },
      }),
      this.prisma.contract.count({ where }),
    ]);

    const pageCount = Math.ceil(total / limit);

    return {
      data: await Promise.all(
        contracts.map((contract) => this.mapper.toDomain(contract)),
      ),
      pageCount,
    };
  }

  async findById(id: string): Promise<Contract | null> {
    const contract = await this.prisma.contract.findUnique({
      where: {
        id,
      },
      include: {
        user: true,
        team: true,
        season: true,
        contractPayments: true,
      },
    });
    return await this.mapper.toDomain(contract);
  }

  async findByIds(ids: string[]): Promise<Contract[]> {
    const contracts = await this.prisma.contract.findMany({
      where: {
        id: {
          in: ids,
        },
      },
      include: {
        user: true,
        team: true,
        season: true,
        contractPayments: true,
      },
    });
    return await Promise.all(
      contracts.map((contract) => this.mapper.toDomain(contract)),
    );
  }

  async delete(id: string): Promise<void> {
    await this.prisma.contract.delete({
      where: {
        id,
      },
    });
  }

  async deleteByIds(ids: string[]): Promise<void> {
    await this.prisma.contract.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async deleteContractDocuments(
    id: string,
    documents: string[],
  ): Promise<void> {
    await this.prisma.contract.update({
      where: { id },
      data: {
        documents,
      },
    });
  }

  // Contract Payment Methods
  async createContractPayment(
    contractPayment: ContractPayment,
  ): Promise<ContractPayment> {
    const mapped = await this.paymentMapper.toPrisma(contractPayment);
    const createdPayment = await this.prisma.contractPayment.create({
      data: {
        ...mapped,
      },
      include: {
        contract: {
          include: {
            user: true,
          },
        },
      },
    });
    return await this.paymentMapper.toDomain(createdPayment);
  }

  async updateContractPayment(
    id: string,
    contractPayment: Partial<ContractPayment>,
  ): Promise<ContractPayment> {
    const mapped = await this.paymentMapper.toPrisma(
      contractPayment as ContractPayment,
    );
    const updatedPayment = await this.prisma.contractPayment.update({
      where: { id },
      data: {
        ...mapped,
      },
      include: {
        contract: {
          include: {
            user: true,
          },
        },
      },
    });
    return await this.paymentMapper.toDomain(updatedPayment);
  }

  async findContractPaymentById(id: string): Promise<ContractPayment | null> {
    const payment = await this.prisma.contractPayment.findUnique({
      where: {
        id,
      },
      include: {
        contract: {
          include: {
            user: true,
          },
        },
      },
    });
    return await this.paymentMapper.toDomain(payment);
  }

  async deleteContractPayment(id: string): Promise<void> {
    await this.prisma.contractPayment.delete({
      where: {
        id,
      },
    });
  }

  async deleteContractPaymentByIds(ids: string[]): Promise<void> {
    await this.prisma.contractPayment.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async deleteContractPaymentDocuments(
    id: string,
    documents: string[],
  ): Promise<void> {
    await this.prisma.contractPayment.update({
      where: { id },
      data: {
        documents,
      },
    });
  }

  private buildWhereClause(query: any, currentUser: CurrentUser) {
    const { userId, teamId, seasonId, from, to } = query;

    const whereClause: any = {};

    if (userId) {
      whereClause.userId = userId;
    }

    if (teamId) {
      whereClause.teamId = teamId;
    } else if (currentUser.teamsIds.length > 0) {
      whereClause.teamId = {
        in: currentUser.teamsIds,
      };
    }

    if (seasonId) {
      whereClause.seasonId = seasonId;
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
