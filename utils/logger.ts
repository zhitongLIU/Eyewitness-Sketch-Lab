
import { APP_CONFIG } from '../config';

const getTimestamp = () => new Date().toISOString().split('T')[1].split('Z')[0];

export const logger = {
  log: (module: string, message: string, data?: any) => {
    if (!APP_CONFIG.DEBUG_MODE) return;
    console.log(
      `[${getTimestamp()}] [${module}] ${message}`,
      data !== undefined ? data : ''
    );
  },
  warn: (module: string, message: string, data?: any) => {
    if (!APP_CONFIG.DEBUG_MODE) return;
    console.warn(
      `[${getTimestamp()}] [${module}] WARN: ${message}`,
      data !== undefined ? data : ''
    );
  },
  error: (module: string, message: string, error?: any) => {
    // Errors are always logged, but without CSS formatting
    console.error(
      `[${getTimestamp()}] [${module}] CRITICAL: ${message}`,
      error !== undefined ? error : ''
    );
  }
};
