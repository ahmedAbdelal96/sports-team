import { CurrentUser } from 'src/types/current-user.interface';
import { TimeTable } from './time-table.entity';

export interface ITimeTableRepository {
  create(timeTable: TimeTable): Promise<TimeTable>;
  update(id: string, timeTable: Partial<TimeTable>): Promise<TimeTable>;
  findAll(
    query: any,
    currentUser: CurrentUser,
  ): Promise<{
    data: TimeTable[];
    pageCount: number;
  }>;
  findById(id: string): Promise<TimeTable | null>;
  findByIds(ids: string[]): Promise<TimeTable[]>;
  delete(id: string): Promise<void>;
  deleteByIds(ids: string[]): Promise<void>;
  deleteTimeTableDocuments(id: string, documents: string[]): Promise<void>;
}

export const TIME_TABLE_REPOSITORY = Symbol('ITimeTableRepository');
