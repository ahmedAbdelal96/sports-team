import { Permission } from './permissions.entity';

export interface IPermissionRepository {
  findAll(): Promise<Permission[]>;
  findById(id: string): Promise<Permission | null>;
  findByIds(ids: string[]): Promise<Permission[]>;
  findByCode(code: string): Promise<Permission | null>;
  create(permission: Permission): Promise<Permission>;
  update(id: string, permission: Partial<Permission>): Promise<Permission>;
  delete(id: string): Promise<void>;
}

export const PERMISSIONS_REPOSITORY = Symbol('IPermissionRepository');
