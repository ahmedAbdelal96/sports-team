import { Expose, plainToClass, Type } from 'class-transformer';
import { ClubVM } from 'src/modules/club/presentation/ClubVM';
import { TeamVM } from 'src/modules/team/presentation/TeamVM';
import { Sport } from '../domain/sport.entity';

export class SportVM {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  arabicName: string;

  @Expose()
  logo: string;

  @Expose()
  @Type(() => ClubVM)
  clubs: ClubVM[];

  @Expose()
  @Type(() => TeamVM)
  teams: TeamVM[];

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  static toViewModel(sport: Sport): SportVM {
    return plainToClass(SportVM, sport, {
      excludeExtraneousValues: true,
    });
  }
}
