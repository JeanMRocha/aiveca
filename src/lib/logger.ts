// Logger system with different levels and contexts
type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  context: string;
  message: string;
  data?: any;
  stack?: string;
}

class Logger {
  private logs: LogEntry[] = [];
  private isDevelopment = typeof window !== 'undefined' && process.env.NODE_ENV === 'development';

  private createEntry(level: LogLevel, context: string, message: string, data?: any): LogEntry {
    return {
      timestamp: new Date().toISOString(),
      level,
      context,
      message,
      data,
      stack: new Error().stack,
    };
  }

  private formatLog(entry: LogEntry): string {
    const prefix = `[${entry.timestamp}] [${entry.level.toUpperCase()}] [${entry.context}]`;
    const data = entry.data ? ` | Data: ${JSON.stringify(entry.data)}` : '';
    return `${prefix} ${entry.message}${data}`;
  }

  private output(entry: LogEntry): void {
    const formatted = this.formatLog(entry);

    if (this.isDevelopment) {
      switch (entry.level) {
        case 'debug':
          console.debug(formatted, entry.data);
          break;
        case 'info':
          console.info(formatted, entry.data);
          break;
        case 'warn':
          console.warn(formatted, entry.data);
          break;
        case 'error':
          console.error(formatted, entry.data, entry.stack);
          break;
      }
    }

    // Store in memory (max 100 entries)
    this.logs.push(entry);
    if (this.logs.length > 100) {
      this.logs.shift();
    }
  }

  debug(context: string, message: string, data?: any): void {
    this.output(this.createEntry('debug', context, message, data));
  }

  info(context: string, message: string, data?: any): void {
    this.output(this.createEntry('info', context, message, data));
  }

  warn(context: string, message: string, data?: any): void {
    this.output(this.createEntry('warn', context, message, data));
  }

  error(context: string, message: string, data?: any): void {
    this.output(this.createEntry('error', context, message, data));
  }

  getLogs(): LogEntry[] {
    return [...this.logs];
  }

  clearLogs(): void {
    this.logs = [];
  }

  exportLogs(): string {
    return JSON.stringify(this.logs, null, 2);
  }
}

// Singleton instance
export const logger = new Logger();

