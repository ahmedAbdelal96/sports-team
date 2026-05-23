import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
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
import { Contract } from '../domain/contract.entity';
import {
  CONTRACT_REPOSITORY,
  IContractRepository,
} from '../domain/contract.repository.interface';

@Injectable()
export class UpdateContractUseCase {
  constructor(
    @Inject(CONTRACT_REPOSITORY)
    private readonly contractRepository: IContractRepository,
    @Inject(STORAGE_SERVICE)
    private readonly storageService: IStorageService,
    @Inject(SEASON_REPOSITORY)
    private readonly seasonRepo: ISeasonRepository,
    @Inject(PUSH_NOTIFICATION_SERVICE)
    private readonly pushNotificationService: IPushNotificationService,
  ) {}

  async execute(
    id: string,
    input: Partial<Contract>,
    files?: Express.Multer.File[],
  ): Promise<Contract> {
    const contract = await this.contractRepository.findById(id);
    if (!contract) {
      throw new NotFoundException('Contract not found');
    }

    // Create a mutable copy of the input
    const updatedData: any = { ...input };

    // If updating the seasonId and new one not provided, use current season
    if (updatedData.seasonId === null || updatedData.seasonId === undefined) {
      const season = await this.seasonRepo.findCurrentSeason();

      if (!season) {
        throw new BadRequestException('No Current Season is set');
      }

      updatedData.seasonId = season.id;
    }

    let newDocuments: string[] = [];

    if (files?.length) {
      newDocuments = await Promise.all(
        files.map(async (file) => {
          return await this.storageService.upload(
            FilesLocationsEnum.contracts,
            file,
          );
        }),
      );
    }

    // Combine existing and new documents
    if (newDocuments.length > 0) {
      updatedData.documents = [...(contract.documents || []), ...newDocuments];
    }

    this.pushNotificationService.sendToDevice({
      title: 'تم تعديل عقد',
      body: `تم تعديل عقد سابق للك لمعرفة التفاصيل اضغط هنا`,
      FCMToken: contract.user.FCMToken,
      data: `/contract?id=${contract.id}`,
      readOrNot: false,
      eventDate: contract.createdAt,
    });

    return await this.contractRepository.update(id, updatedData);
  }
}
