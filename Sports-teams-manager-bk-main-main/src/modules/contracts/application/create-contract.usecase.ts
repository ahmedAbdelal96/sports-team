import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { FilesLocationsEnum } from 'src/enums/files-locations.enum';
import {
  IPushNotificationService,
  PUSH_NOTIFICATION_SERVICE,
} from 'src/modules/notification/push-notification/domain/push-notification.service.interface';
import {
  ISeasonRepository,
  SEASON_REPOSITORY,
} from 'src/modules/season/domain/season.repository.interface';
import {
  IStorageService,
  STORAGE_SERVICE,
} from 'src/modules/storage/domain/storage.service.interface';
import { CurrentUser } from 'src/types/current-user.interface';
import { Contract } from '../domain/contract.entity';
import {
  CONTRACT_REPOSITORY,
  IContractRepository,
} from '../domain/contract.repository.interface';
import { ContractFilesResolver } from '../infrastructure/contract-files-resolver';

@Injectable()
export class CreateContractUseCase {
  constructor(
    @Inject(CONTRACT_REPOSITORY)
    private readonly contractRepository: IContractRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    @Inject(SEASON_REPOSITORY)
    private readonly seasonRepo: ISeasonRepository,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
    private readonly filesResolver: ContractFilesResolver,
  ) {}

  async execute(
    input: Omit<Contract, 'id' | 'createdAt' | 'updatedAt' | 'amountRecieved'>,
    currentUser: CurrentUser,
    files?: Express.Multer.File[],
  ): Promise<Contract> {
    let documents: string[] = [];
    let seasonId = input.seasonId;

    // Get current season if seasonId is not provided
    if (!seasonId) {
      const season = await this.seasonRepo.findCurrentSeason();

      if (!season) {
        throw new BadRequestException('No Current Season is set');
      }

      seasonId = season.id;
    }

    if (files?.length) {
      documents = await Promise.all(
        files.map(async (file) => {
          return await this.storageService.upload(
            FilesLocationsEnum.contracts,
            file,
          );
        }),
      );
    }

    const contract = new Contract(
      input.userId,
      input.teamId,
      seasonId,
      input.totalDues,
      undefined,
      undefined,
      undefined,
      0,
      documents,
    );

    this.pushNotificationService.sendToDevice({
      title: 'تم إنشاء عقد جديد',
      body: `تم إنشاء عقد جديد للك لمعرفة التفاصيل اضغط هنا`,
      FCMToken: input.userId,
      data: `/contract?id=${contract.id}`,
      readOrNot: false,
      eventDate: contract.createdAt,
    });

    return await this.contractRepository.create(contract);
  }
}
