import { Inject, Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { mkdir, rmdir, unlink, writeFile } from 'fs/promises';
import { join } from 'path';
import {
  CONFIG_SERVICE,
  IConfigService,
} from 'src/config/config.service.interface';
import { IStorageService } from '../domain/storage.service.interface';
@Injectable()
export class LocalStorageService implements IStorageService {
  private readonly basePath = join(process.cwd(), 'uploads');

  constructor(
    @Inject(CONFIG_SERVICE) private readonly appConfigService: IConfigService,
  ) {}

  //Unused
  async generatePreSignedURL(
    folder: string,
    contentType: string,
  ): Promise<any> {
    // Local storage doesn't need signed URLs, just return expected path
    const fileUuid = `${randomUUID()}`;
    const filePath = `${folder}/${fileUuid}`;
    return {
      uploadUrl: `/uploads/${filePath}`, // public serve path
      fileUuid,
    };
  }

  async upload(folder: string, file: Express.Multer.File): Promise<string> {
    const folderPath = join(this.basePath, folder);
    const fileUuid = `${randomUUID()}-${file.originalname}`;
    const fullPath = join(folderPath, fileUuid);

    await mkdir(folderPath, { recursive: true });
    await writeFile(fullPath, file.buffer);

    return fileUuid;
  }

  async getFileLink(folder: string, fileUuid: string): Promise<string> {
    // Assumes ServeStaticModule serves from `/uploads`
    return `${this.appConfigService.getServerUrl()}/uploads/${folder}/${fileUuid}`;
  }

  async deleteItem(folder: string, fileUuid: string): Promise<void> {
    console.log('deleteItem', folder, fileUuid);
    if (!fileUuid) {
      return;
    }
    const filePath = join(this.basePath, folder, fileUuid);
    await unlink(filePath).catch(() => {}); // Ignore if file doesn't exist
  }

  async deleteFolder(folder: string): Promise<void> {
    const folderPath = join(this.basePath, folder);
    await rmdir(folderPath, { recursive: true }).catch(() => {}); // Ignore if folder doesn't exist
  }

  async getFileUUID(link: string): Promise<string> {
    const paths = link.split('/');
    return paths[paths.length - 1];
  }
}
