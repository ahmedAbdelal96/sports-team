import { Expose, plainToClass } from 'class-transformer';
import { Season } from '../domain/season.entity';

export class SeasonVM {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  startDate: Date;

  @Expose()
  endDate: Date;

  //TODO
  @Expose()
  attendances: any;

  @Expose()
  penalties: any;

  @Expose()
  injuries: any;

  @Expose()
  timeTables: any;

  @Expose()
  trainingSessions: any;

  @Expose()
  camps: any;

  @Expose()
  regulations: any;

  @Expose()
  fitnessSchedules: any;

  @Expose()
  matches: any;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  static toViewModel(season: Season): SeasonVM {
    return plainToClass(SeasonVM, season, {
      excludeExtraneousValues: true,
    });
  }
}
