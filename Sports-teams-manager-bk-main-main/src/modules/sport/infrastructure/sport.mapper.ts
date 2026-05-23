import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { Sport } from '../domain/sport.entity';

@Injectable()
export class SportMapper implements BaseMapper<any, Sport> {
  async toDomain(dbRecord: any): Promise<Sport | null> {
    if (!dbRecord) return null;

    return new Sport(
      dbRecord.name,
      dbRecord.id,
      dbRecord.createdAt ? new Date(dbRecord.createdAt) : undefined,
      dbRecord.updatedAt ? new Date(dbRecord.updatedAt) : undefined,
      dbRecord.logo,
      dbRecord.arabicName,
      dbRecord.clubs,
      dbRecord.teams,
    );
  }

  toPrisma(domain: Sport): any {
    return {
      id: domain.id,
      name: domain.name,
      logo: domain.logo,
      arabicName: domain.arabicName,
    };
  }
}
