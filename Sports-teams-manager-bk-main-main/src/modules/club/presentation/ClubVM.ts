import { Expose, plainToClass, Type } from 'class-transformer';
import { SportVM } from 'src/modules/sport/presentation/SportVM';
import { TeamVM } from 'src/modules/team/presentation/TeamVM';
import { Club } from '../domain/club.entity';

export class ClubVM {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  arabicName: string;

  @Expose()
  country?: string;

  @Expose()
  location?: string;

  @Expose()
  arabicLocation?: string;

  @Expose()
  logo?: string;

  @Expose()
  halls?: any[];

  @Expose()
  @Type(() => TeamVM)
  teams?: TeamVM[];

  @Expose()
  @Type(() => SportVM)
  sports?: SportVM[];

  @Expose()
  createdAt?: Date;

  @Expose()
  updatedAt?: Date;

  static toViewModel(club: Club): ClubVM {
    return plainToClass(ClubVM, club, {
      excludeExtraneousValues: true,
    });
  }

  static toViewModels(clubs: Club[]): ClubVM[] {
    return clubs.map(ClubVM.toViewModel);
  }
}
