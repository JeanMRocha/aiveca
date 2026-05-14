import { useCallback } from 'react';
import { handleError, AppError } from '@/lib/error-handler';
import { logger } from '@/lib/logger';

export function useErrorHandler(context: string) {
  const handle = useCallback(
    (error: unknown) => {
      const appError = handleError(error, context);
      return appError;
    },
    [context]
  );

  const logError = useCallback(
    (message: string, data?: any) => {
      logger.error(context, message, data);
    },
    [context]
  );

  const logInfo = useCallback(
    (message: string, data?: any) => {
      logger.info(context, message, data);
    },
    [context]
  );

  const logWarn = useCallback(
    (message: string, data?: any) => {
      logger.warn(context, message, data);
    },
    [context]
  );

  const logDebug = useCallback(
    (message: string, data?: any) => {
      logger.debug(context, message, data);
    },
    [context]
  );

  return { handle, logError, logInfo, logWarn, logDebug };
}
