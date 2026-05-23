import { Injectable } from '@nestjs/common';
import { BaseMapper } from 'src/abstract/base.mapper';
import { RegulationsAndLaws } from '../domain/regulations.entity';

@Injectable()
export class RegulationsAndLawsMapper
  implements BaseMapper<any, RegulationsAndLaws>
{
  async toDomain(dbRecord: any): Promise<RegulationsAndLaws | null> {
    if (!dbRecord) return null;

    return new RegulationsAndLaws(
      dbRecord.teamId,
      dbRecord.seasonId,
      dbRecord.name,
      dbRecord.description,
      dbRecord.id,
      dbRecord.createdAt,
      dbRecord.updatedAt,
      dbRecord.team,
      dbRecord.season,
      dbRecord.documents,
    );
  }

  toPrisma(domain: RegulationsAndLaws): any {
    return {
      id: domain.id,
      teamId: domain.teamId,
      seasonId: domain.seasonId,
      name: domain.name,
      description: domain.description,
      documents: domain.documents,
    };
  }
}
