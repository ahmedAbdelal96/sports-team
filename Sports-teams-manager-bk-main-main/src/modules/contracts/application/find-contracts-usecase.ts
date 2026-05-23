import { Inject, Injectable } from '@nestjs/common';
import { CurrentUser } from 'src/types/current-user.interface';
import { Contract } from '../domain/contract.entity';
import {
  CONTRACT_REPOSITORY,
  IContractRepository,
} from '../domain/contract.repository.interface';
import { ContractFilesResolver } from '../infrastructure/contract-files-resolver';

@Injectable()
export class FindContractsUseCase {
  constructor(
    @Inject(CONTRACT_REPOSITORY)
    private readonly contractRepository: IContractRepository,
    private readonly filesResolver: ContractFilesResolver,
  ) {}

  async execute(
    query: any,
    currentUser: CurrentUser,
  ): Promise<{ data: Contract[]; pageCount: number }> {
    // If seasonId is not provided, use current season

    const { data, pageCount } = await this.contractRepository.findAll(
      query,
      currentUser,
    );

    const resolvedData = await Promise.all(
      data.map(async (contract) => {
        return await this.filesResolver.resolve(contract);
      }),
    );

    return {
      data: resolvedData,
      pageCount,
    };
  }
}
