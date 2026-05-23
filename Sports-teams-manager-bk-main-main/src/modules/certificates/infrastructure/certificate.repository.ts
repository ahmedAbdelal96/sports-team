import { Injectable } from '@nestjs/common';
import { CurrentUser } from 'src/types/current-user.interface';
import { buildOrderBy, getPagination } from 'src/utils/pagination';
import { PrismaService } from '../../database/prisma.service';
import { Certificate } from '../domain/certificate.entity';
import { ICertificateRepository } from '../domain/certificate.repository.interface';
import { CertificateMapper } from './certificate.mapper';

@Injectable()
export class CertificateRepository implements ICertificateRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: CertificateMapper,
  ) {}

  async create(certificate: Certificate): Promise<Certificate> {
    const mapped = await this.mapper.toPrisma(certificate);
    const createdCertificate = await this.prisma.certificates.create({
      data: {
        ...mapped,
      },
      include: {
        User: true,
      },
    });
    return await this.mapper.toDomain(createdCertificate);
  }

  async update(
    id: string,
    certificate: Partial<Certificate>,
  ): Promise<Certificate> {
    const mapped = await this.mapper.toPrisma(certificate as Certificate);
    const updatedCertificate = await this.prisma.certificates.update({
      where: { id },
      data: {
        ...mapped,
      },
      include: {
        User: true,
      },
    });
    return await this.mapper.toDomain(updatedCertificate);
  }

  async findAll(query: any, currentUser: CurrentUser) {
    const { limit, skip } = getPagination(query.page, query.per_page);
    const orderBy = buildOrderBy(query);
    const where = this.buildWhereClause(query, currentUser);
    const [certificates, total] = await this.prisma.$transaction([
      this.prisma.certificates.findMany({
        skip: skip || undefined,
        take: limit || undefined,
        where,
        orderBy,
        include: {
          User: {
            include: {
              teams: true,
              profile: true,
            },
          },
        },
      }),
      this.prisma.certificates.count({ where }),
    ]);

    const pageCount = Math.ceil(total / limit);

    return {
      data: await Promise.all(
        certificates.map((certificate) => this.mapper.toDomain(certificate)),
      ),
      pageCount,
    };
  }

  async findById(id: string): Promise<Certificate | null> {
    const certificate = await this.prisma.certificates.findUnique({
      where: {
        id,
      },
      include: {
        User: true,
      },
    });
    return await this.mapper.toDomain(certificate);
  }

  async findByIds(ids: string[]): Promise<Certificate[]> {
    const certificates = await this.prisma.certificates.findMany({
      where: {
        id: {
          in: ids,
        },
      },
      include: {
        User: true,
      },
    });
    return await Promise.all(
      certificates.map((certificate) => this.mapper.toDomain(certificate)),
    );
  }

  async delete(id: string): Promise<void> {
    await this.prisma.certificates.delete({
      where: {
        id,
      },
    });
  }

  async deleteByIds(ids: string[]): Promise<void> {
    await this.prisma.certificates.deleteMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }

  async deleteCertificateDocuments(
    id: string,
    documents: string[],
  ): Promise<void> {
    await this.prisma.certificates.update({
      where: { id },
      data: {
        documents,
      },
    });
  }

  private buildWhereClause(query: any, currentUser: CurrentUser) {
    const { name, details, userId } = query;
    const whereClause: any = {};

    if (userId) {
      whereClause.userId = userId;
    } else {
      whereClause.userId = currentUser.id;
    }

    if (name) {
      whereClause.name = {
        contains: name,
        mode: 'insensitive',
      };
    }

    if (details) {
      whereClause.details = {
        contains: details,
        mode: 'insensitive',
      };
    }

    return whereClause;
  }
}
