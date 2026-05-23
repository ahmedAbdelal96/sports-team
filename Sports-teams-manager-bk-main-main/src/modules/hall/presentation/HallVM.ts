import { Expose, plainToClass, Type } from 'class-transformer';
import { ClubVM } from 'src/modules/club/presentation/ClubVM';
import { Hall } from '../domain/hall.entity';

export class HallVM {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  location: string;

  @Expose()
  images: string[];

  @Expose()
  @Type(() => ClubVM)
  club: ClubVM;

  //TODO
  @Expose()
  trainingSessions: any[];

  //TODO
  @Expose()
  matches: any[];

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  static toViewModel(hall: Hall): HallVM {
    return plainToClass(HallVM, hall, {
      excludeExtraneousValues: true,
    });
  }
}
