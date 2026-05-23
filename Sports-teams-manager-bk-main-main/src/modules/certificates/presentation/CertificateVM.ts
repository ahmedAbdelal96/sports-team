import { Expose, plainToClass, Type } from 'class-transformer';
import { UserVM } from 'src/modules/user/presentation/UserVM';
import { Certificate } from '../domain/certificate.entity';

export class CertificateVM {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  @Type(() => UserVM)
  User: UserVM;

  @Expose()
  documents: string[];

  @Expose()
  createdAt: Date;

  @Expose()
  details: string;

  @Expose()
  updatedAt: Date;

  static toViewModel(certificate: Certificate): CertificateVM {
    return plainToClass(CertificateVM, certificate, {
      excludeExtraneousValues: true,
    });
  }
}
