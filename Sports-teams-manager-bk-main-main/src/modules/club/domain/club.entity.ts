import { Sport } from 'src/modules/sport/domain/sport.entity';
import { Team } from 'src/modules/team/domain/team.entity';
import { generateUUID } from 'src/utils/generate-uuid';

export class Club {
  constructor(
    public readonly name: string,
    public readonly id: string = generateUUID(),
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
    public readonly country?: string,
    public readonly location?: string,
    public readonly arabicLocation?: string,
    public readonly arabicName?: string,
    public logo?: string,
    //TODO
    public readonly halls?: any[],
    public teams?: Team[],
    public sports?: Sport[],
  ) {}
}
