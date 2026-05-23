import { BadRequestException } from '@nestjs/common';
import { Request } from 'express';
import * as multer from 'multer';

export const LogoValidationOptions = {
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
  fileFilter(
    req: Request,
    file: Express.Multer.File,
    cb: multer.FileFilterCallback,
  ) {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/jpg'];
    if (!allowedTypes.includes(file.mimetype)) {
      return cb(
        new BadRequestException(
          'Only image files (jpg, png, gif) are allowed!',
        ),
      );
    }

    cb(null, true); // ✅ passed
  },
};
