import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { Club } from '../domain/club.entity';

@Injectable()
export class ClubMapper implements BaseMapper<any, Club> {
  async toDomain(dbRecord: any): Promise<Club | null> {
    if (!dbRecord) return null;

    return new Club(
      dbRecord.name,
      dbRecord.id,
      dbRecord.createdAt ? new Date(dbRecord.createdAt) : undefined,
      dbRecord.updatedAt ? new Date(dbRecord.updatedAt) : undefined,
      dbRecord.country,
      dbRecord.location,
      dbRecord.arabicLocation,
      dbRecord.arabicName,
      dbRecord.logo,
      dbRecord.halls,
      dbRecord.teams,
      dbRecord.sports,
    );
  }

  async toPrisma(domain: Club): Promise<any> {
    return {
      id: domain.id,
      name: domain.name,
      country: domain.country,
      location: domain.location,
      logo: domain.logo,
      arabicLocation: domain.arabicLocation,
      arabicName: domain.arabicName,
    };
  }
}
