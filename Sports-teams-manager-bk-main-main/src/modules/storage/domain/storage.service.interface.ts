export interface IStorageService {
  generatePreSignedURL(folder: string, contentType: string): Promise<any>;
  upload(folder: string, file: Express.Multer.File): Promise<string>;
  getFileLink(folder: string, fileUuid: string): Promise<string>;
  deleteItem(folder: string, fileUuid: string): Promise<void>;
  deleteFolder(folder: string): Promise<void>;
  getFileUUID(link: string): Promise<string>;
}

export const STORAGE_SERVICE = Symbol('IStorageService');
