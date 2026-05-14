import { logger } from './logger';

export class AppError extends Error {
  constructor(
    public code: string,
    public message: string,
    public context: string,
    public statusCode: number = 500,
    public data?: any
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export function handleError(error: unknown, context: string = 'Unknown'): AppError {
  let appError: AppError;

  if (error instanceof AppError) {
    appError = error;
  } else if (error instanceof Error) {
    appError = new AppError(
      'UNHANDLED_ERROR',
      error.message,
      context,
      500,
      { originalError: error.name }
    );
  } else {
    appError = new AppError(
      'UNKNOWN_ERROR',
      String(error),
      context,
      500,
      { raw: error }
    );
  }

  // Log the error
  logger.error(appError.context, `[${appError.code}] ${appError.message}`, {
    statusCode: appError.statusCode,
    data: appError.data,
    stack: appError.stack,
  });

  return appError;
}

// Common error creators
export const Errors = {
  NotFound: (context: string, resource: string) =>
    new AppError('NOT_FOUND', `${resource} not found`, context, 404),

  Unauthorized: (context: string) =>
    new AppError('UNAUTHORIZED', 'Unauthorized access', context, 401),

  Forbidden: (context: string) =>
    new AppError('FORBIDDEN', 'Access forbidden', context, 403),

  ValidationError: (context: string, details: any) =>
    new AppError('VALIDATION_ERROR', 'Validation failed', context, 400, details),

  ServerError: (context: string, message: string) =>
    new AppError('SERVER_ERROR', message, context, 500),

  NetworkError: (context: string) =>
    new AppError('NETWORK_ERROR', 'Network request failed', context, 503),
};
