import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { CampTrainings } from '../domain/camp.entity';

@Injectable()
export class CampTrainingMapper implements BaseMapper<any, CampTrainings> {
  async toDomain(dbRecord: any): Promise<CampTrainings | null> {
    if (!dbRecord) return null;

    return new CampTrainings(
      dbRecord.id,
      dbRecord.campId,
      dbRecord.startDate,
      dbRecord.duration,
      dbRecord.name,
      dbRecord.description,
      dbRecord.createdAt,
      dbRecord.updatedAt,
      dbRecord.camp,
    );
  }

  async toPrisma(domain: CampTrainings): Promise<any> {
    return {
      id: domain.id,
      name: domain.name,
      description: domain.description,
      startDate: domain.startDate,
      duration: domain.duration,
      campId: domain.campId,
    };
  }
}
