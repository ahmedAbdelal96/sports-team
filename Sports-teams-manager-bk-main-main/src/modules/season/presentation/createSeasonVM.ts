import { Type } from 'class-transformer';
import { IsDate, IsNotEmpty, MinLength } from 'class-validator';

export class CreateSeasonVM {
  @IsNotEmpty()
  @MinLength(3)
  name: string;

  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  startDate: Date;

  @IsNotEmpty()
  @IsDate()
  @Type(() => Date)
  endDate: Date;
}
