import { CurrentUser } from 'src/types/current-user.interface';
import { Hall } from './hall.entity';

export interface IHallRepository {
  create(hall: Hall): Promise<Hall>;
  update(id: string, hall: Partial<Hall>): Promise<Hall>;
  findAll(
    query: any,
    currentUser: CurrentUser,
  ): Promise<{
    data: Hall[];
    pageCount: number;
  }>;
  findById(id: string): Promise<Hall | null>;
  findByName(name: string, clubId: string): Promise<Hall | null>;
  findByIds(ids: string[]): Promise<Hall[]>;
  delete(id: string): Promise<void>;
  deleteByIds(ids: string[]): Promise<void>;
  deleteHallImages(id: string, images: string[]): Promise<void>;
}

export const HALL_REPOSITORY = Symbol('IHallRepository');
