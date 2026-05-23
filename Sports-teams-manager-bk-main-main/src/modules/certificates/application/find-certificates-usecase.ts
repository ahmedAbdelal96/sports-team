import { Inject, Injectable } from '@nestjs/common';
import { SharedLoggerService } from 'src/shared/logger/logger.service';
import { CurrentUser } from 'src/types/current-user.interface';
import {
  CERTIFICATE_REPOSITORY,
  ICertificateRepository,
} from '../domain/certificate.repository.interface';
import { CertificateFilesResolver } from '../infrastructure/certificate-files-resolver';

@Injectable()
export class FindCertificatesUseCase {
  constructor(
    @Inject(CERTIFICATE_REPOSITORY)
    private readonly certificateRepo: ICertificateRepository,
    private readonly certificateFilesResolver: CertificateFilesResolver,
    private readonly logger: SharedLoggerService,
  ) {}

  // TODO add query type
  async execute(query: any, currentUser: CurrentUser) {
    try {
      const { data, pageCount } = await this.certificateRepo.findAll(
        query,
        currentUser,
      );

      return {
        data: await Promise.all(
          data.map((certificate) =>
            this.certificateFilesResolver.resolve(certificate),
          ),
        ),
        pageCount,
      };
    } catch (error) {
      this.logger.error(error);
      throw error;
    }
  }
}
