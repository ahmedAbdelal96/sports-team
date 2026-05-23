import { Club } from 'src/modules/club/domain/club.entity';
import { Role } from 'src/modules/roles & permissions/roles/domain/roles.entity';
import { Sport } from 'src/modules/sport/domain/sport.entity';
import { User } from 'src/modules/user/domain/user.entity';
import { generateUUID } from 'src/utils/generate-uuid';

export class Team {
  constructor(
    public readonly name: string,
    public readonly subscriptionStart: Date,
    public readonly subscriptionEnd: Date,
    public readonly clubId: string,
    public readonly sportId: string,
    public readonly id: string = generateUUID(),
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
    public logo?: string,
    public readonly arabicName?: string,
    public users?: User[],
    public readonly trainingSessions?: any[],
    public readonly camps?: any[],
    public readonly timeTables?: any[],
    public readonly regulations?: any[],
    public readonly fitnessSchedules?: any[],
    public readonly matches?: any[],
    public readonly attendance?: any[],
    public readonly contracts?: any[],
    public readonly leagues?: any[],
    public readonly roles?: Role[],
    public club?: Club,
    public sport?: Sport,
  ) {}
}
