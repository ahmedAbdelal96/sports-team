import { CurrentUser } from 'src/types/current-user.interface';
import { RegulationsAndLaws } from './regulations.entity';

export interface IRegulationsAndLawsRepository {
  create(regulationsAndLaws: RegulationsAndLaws): Promise<RegulationsAndLaws>;
  update(
    id: string,
    regulationsAndLaws: Partial<RegulationsAndLaws>,
  ): Promise<RegulationsAndLaws>;
  findAll(
    query: any,
    currentUser: CurrentUser,
  ): Promise<{
    data: RegulationsAndLaws[];
    pageCount: number;
  }>;
  findById(id: string): Promise<RegulationsAndLaws | null>;
  findByIds(ids: string[]): Promise<RegulationsAndLaws[]>;
  delete(id: string): Promise<void>;
  deleteByIds(ids: string[]): Promise<void>;
  deleteRegulationsAndLawsDocuments(
    id: string,
    documents: string[],
  ): Promise<void>;
}

export const REGULATIONS_AND_LAWS_REPOSITORY = Symbol(
  'IRegulationsAndLawsRepository',
);
