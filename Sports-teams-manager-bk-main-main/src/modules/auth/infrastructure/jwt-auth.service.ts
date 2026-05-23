import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { Cache } from 'cache-manager';
import { PermissionsEnum } from 'src/enums/permissions.enum';
import { IAuthService } from 'src/modules/auth/domain/auth.service.interface';
import { PrismaService } from 'src/modules/database/prisma.service';
import { Permission } from 'src/modules/roles & permissions/permissions/domain/permissions.entity';
import { User } from 'src/modules/user/domain/user.entity';
import {
  IUserRepository,
  USER_REPOSITORY,
} from 'src/modules/user/domain/user.repository.interface';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class JwtAuthService implements IAuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaService,
    @Inject(USER_REPOSITORY) private readonly userRepo: IUserRepository,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  async validateUser(userName: string, password: string): Promise<User | null> {
    let user = await this.userRepo.findByEmail(userName);
    if (!user) {
      user = await this.userRepo.findByCivilNumber(userName);
    }
    if (!user) {
      console.log('[auth] user not found for', userName);
      return null;
    }

    const isValid = await bcrypt.compare(password, user.password);
    console.log('[auth] password valid:', isValid, 'for', user.email);
    return isValid ? user : null;
  }

  async validateActiveUser(email: string): Promise<boolean> {
    const user = await this.userRepo.findByEmail(email);
    if (!user) {
      return null;
    }
    return !user.tempPassword;
  }

  async login(user: User): Promise<{ token: string; user: User }> {
    const token = await this.generateAccessToken(user);
    const userPermissions = [
      ...user.role.permissions.map((p: Permission) => p.code),
    ];
    const key = `permissions-${user.id}`;
    await this.cacheManager.set(key, userPermissions);
    return { token, user };
  }

  async hashPassword(password: string): Promise<string> {
    return await bcrypt.hash(password, 10);
  }

  async validatePassword(
    password: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return await bcrypt.compare(password, hashedPassword);
  }

  async generateToken(userId: string): Promise<string> {
    const resetToken = uuidv4();
    const hashedToken = await bcrypt.hash(resetToken, 10);
    const expiryDate = new Date(Date.now() + 3600000);

    await this.prisma.forgotToken.create({
      data: {
        token: hashedToken,
        userId,
        expiryDate,
      },
    });
    return resetToken;
  }

  async validateToken(id: string, token: string): Promise<boolean> {
    const userToken = await this.prisma.forgotToken.findFirst({
      where: {
        userId: id,
      },
    });
    if (!userToken) {
      return false;
    }
    if (userToken.expiryDate < new Date()) {
      return false;
    }
    const isValid = await bcrypt.compare(token, userToken.token);
    return isValid;
  }

  async deleteValidToken(userId: string): Promise<void> {
    await this.prisma.forgotToken.deleteMany({
      where: {
        userId,
      },
    });
  }

  private async generateAccessToken(user: User) {
    //TODO remove role from the token
    const subsTeams = user.teams.filter(
      (team) =>
        new Date() >= new Date(team.subscriptionStart) &&
        new Date() <= new Date(team.subscriptionEnd),
    );

    if (
      subsTeams.length === 0 &&
      !user.role.permissions.some(
        (permission) => permission.code === PermissionsEnum.owners_permissions,
      )
    ) {
      throw new UnauthorizedException(
        'User has no active teams , Please contact the admin',
      );
    }
    const payload = {
      id: user.id,
      name: user.name,
      email: user.email,
      roleId: user.roleId,
      teamsIds: subsTeams ? subsTeams.map((team) => team.id) : [],
    };
    const token = await this.jwtService.signAsync(payload);
    return token;
  }
}
