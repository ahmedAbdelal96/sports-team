import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { Certificate } from '../domain/certificate.entity';

@Injectable()
export class CertificateMapper implements BaseMapper<any, Certificate> {
  async toDomain(dbRecord: any): Promise<Certificate | null> {
    if (!dbRecord) return null;

    return new Certificate(
      dbRecord.name,
      dbRecord.userId,
      dbRecord.id,
      dbRecord.createdAt,
      dbRecord.updatedAt,
      dbRecord.details,
      dbRecord.documents,
      dbRecord.User,
    );
  }

  toPrisma(domain: Certificate): any {
    return {
      id: domain.id,
      name: domain.name,
      userId: domain.userId,
      details: domain.details,
      documents: domain.documents,
    };
  }
}
