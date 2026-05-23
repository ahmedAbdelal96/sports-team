import { generateUUID } from 'src/utils/generate-uuid';

export class Season {
  constructor(
    public readonly name: string,
    public readonly startDate: Date,
    public readonly endDate: Date,
    public readonly id: string = generateUUID(),
    public readonly createdAt?: Date,
    public readonly updatedAt?: Date,
    //TODO
    public readonly attendances?: any[],
    public readonly penalties?: any[],
    public readonly injuries?: any[],
    public readonly timeTables?: any[],
    public readonly trainingSessions?: any[],
    public readonly camps?: any[],
    public readonly regulations?: any[],
    public readonly fitnessSchedules?: any[],
    public readonly matches?: any[],
    public readonly contracts?: any[],
    public readonly leagues?: any[],
  ) {}
}
