import { Profile } from 'src/modules/profile/domain/profile.entity';
import { Team } from 'src/modules/team/domain/team.entity';
import { generateUUID } from 'src/utils/generate-uuid';
import { Role } from '../../roles & permissions/roles/domain/roles.entity';

export class User {
  constructor(
    public readonly name: string,
    public readonly email: string,
    public password: string,
    public readonly roleId: string,
    public readonly civilNumber: string,
    public readonly nationality: string,
    public readonly gender: 'MALE' | 'FEMALE',
    public readonly tempPassword: boolean = true,
    public readonly id: string = generateUUID(),
    public readonly role: Role,
    public teams: Team[],
    public teamsIds: string[],
    public readonly arabicName?: string,
    public readonly birthDate?: Date,
    public avatar?: string,
    public readonly phone?: string,
    public readonly FCMToken?: string,
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
    //TODO
    public readonly profile?: Profile,
    public readonly penalties?: any[],
    public readonly injuries?: any[],
    public readonly contracts?: any[],
    public readonly attendance?: any[],
    public readonly issuedPenalties?: any[],
    public readonly fitnessSchedules?: any[],
    public readonly notifications?: any[],
  ) {}
}
