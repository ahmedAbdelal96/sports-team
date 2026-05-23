// src/shared/filters/global-exception.filter.ts
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    let message = 'Internal server error';
    let fieldErrors: Record<string, string[]> | null = null;

    if (exception instanceof HttpException) {
      const res = exception.getResponse();
      if (typeof res === 'object' && res !== null) {
        const {
          message: extractedMessage,
          error,
          fieldErrors: extractedFieldErrors,
        } = res as any;

        if (Array.isArray(extractedMessage)) {
          message = extractedMessage[0] || error;
          fieldErrors = {};

          extractedMessage.forEach((msg: string) => {
            const [field, ...rest] = msg.split(' ');
            if (!fieldErrors[field]) fieldErrors[field] = [];
            fieldErrors[field].push(rest.join(' '));
          });
        } else {
          message = extractedMessage || error;
          // ✅ This line ensures your custom fieldErrors are included
          if (extractedFieldErrors) {
            fieldErrors = extractedFieldErrors;
          }
        }
      }
    }

    if (status === HttpStatus.NOT_FOUND) {
      this.logger.warn(`HTTP Status: ${status} Message: ${message}`);
    } else {
      this.logger.error(
        `HTTP Status: ${status} Error Message: ${message}`,
        exception instanceof Error ? exception.stack : '',
      );
    }

    response.status(status).json({
      status: false,
      message,
      data: null,
      fieldErrors,
    });
  }
}
