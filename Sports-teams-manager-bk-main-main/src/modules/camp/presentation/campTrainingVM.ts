import { Expose, plainToClass, Type } from 'class-transformer';
import { CampTrainings } from '../domain/camp.entity';
import { CampVM } from './campVM';

export class CampTrainingVM {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  description: string;

  @Expose()
  startDate: Date;

  @Expose()
  duration: number;

  @Expose()
  @Type(() => CampVM)
  camp: CampVM;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  static toViewModel(campTraining: CampTrainings): CampTrainingVM {
    return plainToClass(CampTrainingVM, campTraining, {
      excludeExtraneousValues: true,
    });
  }
}
