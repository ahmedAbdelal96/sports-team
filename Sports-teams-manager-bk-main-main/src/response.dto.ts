import { Expose, Type } from 'class-transformer';

// Generic API Response DTO
export class ResponseDto<T> {
  @Expose()
  status: boolean;

  @Expose()
  message: string;

  @Expose()
  @Type(() => Object)
  data?: T;

  @Expose()
  @Type(() => Object)
  fieldErrors?: Record<string, string>;
}
