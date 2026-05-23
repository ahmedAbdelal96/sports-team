import { User } from '../../user/domain/user.entity';

export interface IAuthService {
  validateUser(userName: string, password: string): Promise<User | null>;
  validateActiveUser(email: string): Promise<boolean>;
  login(user: User): Promise<{ token: string; user: User }>;
  hashPassword(password: string): Promise<string>;
  validatePassword(password: string, hashedPassword: string): Promise<boolean>;
  generateToken(userId: string): Promise<string>;
  validateToken(id: string, token: string): Promise<boolean>;
  deleteValidToken(userId: string): Promise<void>;
}

export const AUTH_SERVICE = Symbol('AUTH_SERVICE');
