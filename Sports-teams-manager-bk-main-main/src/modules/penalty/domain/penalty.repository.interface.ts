import { CurrentUser } from 'src/types/current-user.interface';
import { Penalty } from './penalty.entity';

export interface IPenaltyRepository {
  create(penalty: Penalty): Promise<Penalty>;
  update(id: string, penalty: Partial<Penalty>): Promise<Penalty>;
  findAll(
    query: any,
    currentUser: CurrentUser,
  ): Promise<{
    data: Penalty[];
    pageCount: number;
    suspensions: number;
    warnings: number;
    fines: number;
  }>;
  findById(id: string): Promise<Penalty | null>;
  findByIds(ids: string[]): Promise<Penalty[]>;
  findByUserId(userId: string): Promise<Penalty[]>;
  delete(id: string): Promise<void>;
  deleteByIds(ids: string[]): Promise<void>;
  deletePenaltyDocuments(id: string, documents: string[]): Promise<void>;
}

export const PENALTY_REPOSITORY = Symbol('IPenaltyRepository');
