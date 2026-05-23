import { Module } from '@nestjs/common';
import { NotificationModule } from '../notification/notification.module';
import { StorageModule } from '../storage/storage.module';
import { UserModule } from '../user/user.module';
import { CreateCertificateUseCase } from './application/create-certificate.usecase';
import { DeleteCertificateDocumentsUseCase } from './application/delete-certificate-documents-usecase';
import { DeleteCertificateUseCase } from './application/delete-certificate-usecase';
import { FindCertificatesUseCase } from './application/find-certificates-usecase';
import { FindOneCertificateUseCase } from './application/find-one-certificate-usecase';
import { UpdateCertificateUseCase } from './application/update-certificate.usecase';
import { CERTIFICATE_REPOSITORY } from './domain/certificate.repository.interface';
import { CertificateFilesResolver } from './infrastructure/certificate-files-resolver';
import { CertificateMapper } from './infrastructure/certificate.mapper';
import { CertificateRepository } from './infrastructure/certificate.repository';
import { CertificateController } from './presentation/certificate.controller';

@Module({
  imports: [StorageModule, UserModule, NotificationModule],
  controllers: [CertificateController],
  providers: [
    CertificateMapper,
    CreateCertificateUseCase,
    DeleteCertificateUseCase,
    FindOneCertificateUseCase,
    FindCertificatesUseCase,
    UpdateCertificateUseCase,
    DeleteCertificateDocumentsUseCase,
    CertificateFilesResolver,
    { provide: CERTIFICATE_REPOSITORY, useClass: CertificateRepository },
  ],
  exports: [CERTIFICATE_REPOSITORY],
})
export class CertificatesModule {}
