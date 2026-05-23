import { CurrentUser } from 'src/types/current-user.interface';
import { User } from './user.entity';

export interface IUserRepository {
  create(user: User): Promise<User>;
  update(id: string, user: Partial<User>): Promise<User>;
  updatePassword(id: string, password: string): Promise<User>;
  adminUpdatePassword(id: string, password: string): Promise<User>;
  findAll(
    query: any,
    currentUser: CurrentUser,
  ): Promise<{
    data: User[];
    pageCount: number;
  }>;
  findById(id: string): Promise<User | null>;
  findByIds(ids: string[]): Promise<User[]>;
  findByRole(roleId: string): Promise<User[]>;
  findByName(name: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  findByPhone(phone: string): Promise<User | null>;
  findByCivilNumber(civilNumber: string): Promise<User | null>;
  findPermissions(id: string): Promise<string[]>;
  findUsersByTeamId(teamId: string): Promise<User[]>;
  delete(id: string): Promise<void>;
  deleteByIds(ids: string[]): Promise<void>;
  deleteAvatar(userId: string): Promise<void>;
}

export const USER_REPOSITORY = Symbol('IUserRepository');
