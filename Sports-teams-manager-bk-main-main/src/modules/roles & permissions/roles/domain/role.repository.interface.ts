import { CurrentUser } from 'src/types/current-user.interface';
import { Role } from './roles.entity';

export interface IRoleRepository {
  findAll(query: any, currentUser: CurrentUser): Promise<Role[]>;
  findById(id: string): Promise<Role | null>;
  findByIds(ids: string[]): Promise<Role[]>;
  findByName(name: string): Promise<Role | null>;
  create(role: Role): Promise<Role>;
  update(id: string, role: Partial<Role>): Promise<Role>;
  delete(id: string): Promise<void>;
  deleteByIds(ids: string[]): Promise<void>;
}

export const ROLE_REPOSITORY = Symbol('IRoleRepository');
