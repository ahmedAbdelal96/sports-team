import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import {
  CERTIFICATE_REPOSITORY,
  ICertificateRepository,
} from '../domain/certificate.repository.interface';
import { CertificateFilesResolver } from '../infrastructure/certificate-files-resolver';

@Injectable()
export class FindOneCertificateUseCase {
  constructor(
    @Inject(CERTIFICATE_REPOSITORY)
    private readonly certificateRepo: ICertificateRepository,
    private readonly certificateFilesResolver: CertificateFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  async execute(id: string) {
    try {
      const certificate = await this.certificateRepo.findById(id);
      if (!certificate) {
        throw new NotFoundException('Certificate not found');
      }

      return await this.certificateFilesResolver.resolve(certificate);
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
