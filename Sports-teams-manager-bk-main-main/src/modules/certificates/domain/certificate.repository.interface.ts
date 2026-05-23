import { CurrentUser } from 'src/types/current-user.interface';
import { Certificate } from './certificate.entity';

export interface ICertificateRepository {
  create(certificate: Certificate): Promise<Certificate>;
  update(id: string, certificate: Partial<Certificate>): Promise<Certificate>;
  findAll(
    query: any,
    currentUser: CurrentUser,
  ): Promise<{
    data: Certificate[];
    pageCount: number;
  }>;
  findById(id: string): Promise<Certificate | null>;
  findByIds(ids: string[]): Promise<Certificate[]>;
  delete(id: string): Promise<void>;
  deleteByIds(ids: string[]): Promise<void>;
  deleteCertificateDocuments(id: string, documents: string[]): Promise<void>;
}

export const CERTIFICATE_REPOSITORY = Symbol('ICertificateRepository');
