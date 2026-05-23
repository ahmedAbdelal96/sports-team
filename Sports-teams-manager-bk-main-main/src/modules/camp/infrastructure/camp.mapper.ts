import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { Camp } from '../domain/camp.entity';

@Injectable()
export class CampMapper implements BaseMapper<any, Camp> {
  async toDomain(dbRecord: any): Promise<Camp | null> {
    if (!dbRecord) return null;

    return new Camp(
      dbRecord.teamId,
      dbRecord.seasonId,
      dbRecord.location,
      dbRecord.startDate,
      dbRecord.endDate,
      dbRecord.id,
      dbRecord.createdAt,
      dbRecord.updatedAt,
      dbRecord.team,
      dbRecord.season,
      dbRecord.name,
      dbRecord.arabicName,
      dbRecord.description,
      dbRecord.documents,
      dbRecord.attendances,
      dbRecord.injuries,
      dbRecord.campTrainings,
    );
  }

  async toPrisma(domain: Camp): Promise<any> {
    return {
      id: domain.id,
      name: domain.name,
      arabicName: domain.arabicName,
      description: domain.description,
      location: domain.location,
      startDate: domain.startDate,
      endDate: domain.endDate,
      documents: domain.documents,
      teamId: domain.teamId,
      seasonId: domain.seasonId,
    };
  }
}
