import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import {
  ISeasonRepository,
  SEASON_REPOSITORY,
} from 'src/modules/season/domain/season.repository.interface';
import { Contract } from '../domain/contract.entity';
import {
  CONTRACT_REPOSITORY,
  IContractRepository,
} from '../domain/contract.repository.interface';
import { ContractFilesResolver } from '../infrastructure/contract-files-resolver';

@Injectable()
export class FindOneContractUseCase {
  constructor(
    @Inject(CONTRACT_REPOSITORY)
    private readonly contractRepository: IContractRepository,
    @Inject(SEASON_REPOSITORY)
    private readonly seasonRepo: ISeasonRepository,
    private readonly filesResolver: ContractFilesResolver,
  ) {}

  async execute(id: string): Promise<Contract> {
    const contract = await this.contractRepository.findById(id);

    if (!contract) {
      throw new NotFoundException(`Contract with ID ${id} not found`);
    }

    return await this.filesResolver.resolve(contract);
  }
}
