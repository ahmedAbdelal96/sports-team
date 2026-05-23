import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { Hall } from '../domain/hall.entity';

@Injectable()
export class HallMapper implements BaseMapper<any, Hall> {
  async toDomain(dbRecord: any): Promise<Hall | null> {
    if (!dbRecord) return null;

    return new Hall(
      dbRecord.name,
      dbRecord.clubId,
      dbRecord.id,
      dbRecord.createdAt,
      dbRecord.updatedAt,
      dbRecord.location,
      dbRecord.club,
      dbRecord.images,
      dbRecord.trainingSessions,
      dbRecord.matches,
    );
  }

  toPrisma(domain: Hall): any {
    return {
      id: domain.id,
      name: domain.name,
      clubId: domain.clubId,
      location: domain.location,
      images: domain.images,
    };
  }
}
