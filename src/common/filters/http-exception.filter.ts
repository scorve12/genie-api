import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { ApiResponse } from '../interfaces/api-response.interface';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'object' && 'message' in exceptionResponse) {
        const msg = exceptionResponse.message;
        message = Array.isArray(msg)
          ? msg.join(', ')
          : typeof msg === 'string'
          ? msg
          : String(msg);
      } else {
        message = exceptionResponse as string;
      }
    }

    const errorResponse: ApiResponse = {
      success: false,
      error: message,
    };

    response.status(status).json(errorResponse);
  }
}
