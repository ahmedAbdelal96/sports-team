import { CurrentUser } from 'src/types/current-user.interface';
import { Camp, CampTrainings } from './camp.entity';

export interface ICampRepository {
  create(camp: Camp): Promise<Camp>;
  update(id: string, camp: Partial<Camp>): Promise<Camp>;
  findAll(
    query: any,
    currentUser: CurrentUser,
  ): Promise<{
    data: Camp[];
    pageCount: number;
  }>;
  findById(id: string): Promise<Camp | null>;
  findByIds(ids: string[]): Promise<Camp[]>;
  delete(id: string): Promise<void>;
  deleteByIds(ids: string[]): Promise<void>;
  deleteCampDocuments(id: string, documents: string[]): Promise<void>;
  createCampTrainings(campTrainings: CampTrainings): Promise<CampTrainings>;
  updateCampTrainings(
    id: string,
    campTrainings: Partial<CampTrainings>,
  ): Promise<CampTrainings>;
  deleteCampTrainings(ids: string[]): Promise<void>;
  findCampTrainingsByIds(ids: string[]): Promise<CampTrainings[]>;
  findCampTrainingById(id: string): Promise<CampTrainings | null>;
}

export const CAMP_REPOSITORY = Symbol('ICampRepository');
