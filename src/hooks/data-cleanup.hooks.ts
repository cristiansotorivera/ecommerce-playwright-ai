import { Logger } from '../utils/logger';
import * as fs from 'fs';
import * as path from 'path';

export class DataCleanupHooks {
  /**
   * Clean test artifacts (screenshots, videos, traces)
   */
  static async cleanTestArtifacts(): Promise<void> {
    const directories = ['screenshots', 'test-results', 'playwright-report'];

    for (const dir of directories) {
      if (fs.existsSync(dir)) {
        try {
          fs.rmSync(dir, { recursive: true, force: true });
          Logger.info(`Cleaned directory: ${dir}`);
        } catch (error) {
          Logger.error(`Failed to clean directory: ${dir}`, error);
        }
      }
    }
  }

  /**
   * Clean old screenshots (older than X days)
   */
  static async cleanOldScreenshots(daysOld = 7): Promise<void> {
    const screenshotDir = 'screenshots';

    if (!fs.existsSync(screenshotDir)) {
      return;
    }

    const now = Date.now();
    const maxAge = daysOld * 24 * 60 * 60 * 1000;

    const files = fs.readdirSync(screenshotDir);
    let cleanedCount = 0;

    files.forEach(file => {
      const filePath = path.join(screenshotDir, file);
      const stats = fs.statSync(filePath);
      const fileAge = now - stats.mtimeMs;

      if (fileAge > maxAge) {
        fs.unlinkSync(filePath);
        cleanedCount++;
      }
    });

    Logger.info(`Cleaned ${cleanedCount} old screenshots (older than ${daysOld} days)`);
  }

  /**
   * Clean authentication state
   */
  static async cleanAuthState(): Promise<void> {
    const authDir = 'playwright/.auth';

    if (fs.existsSync(authDir)) {
      fs.rmSync(authDir, { recursive: true, force: true });
      Logger.info('Cleaned authentication state');
    }
  }

  /**
   * Archive test results
   */
  static async archiveTestResults(archiveName?: string): Promise<void> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const archiveDir = `archives/${archiveName || timestamp}`;

    if (!fs.existsSync('archives')) {
      fs.mkdirSync('archives', { recursive: true });
    }

    fs.mkdirSync(archiveDir, { recursive: true });

    const itemsToArchive = ['test-results', 'playwright-report'];

    itemsToArchive.forEach(item => {
      if (fs.existsSync(item)) {
        const destination = path.join(archiveDir, item);
        fs.cpSync(item, destination, { recursive: true });
        Logger.info(`Archived: ${item} -> ${destination}`);
      }
    });
  }

  /**
   * Get disk space usage
   */
  static getDiskUsage(): { [key: string]: number } {
    const directories = ['screenshots', 'test-results', 'playwright-report', 'archives'];
    const usage: { [key: string]: number } = {};

    directories.forEach(dir => {
      if (fs.existsSync(dir)) {
        usage[dir] = this.getDirectorySize(dir);
      }
    });

    Logger.info('Disk usage (MB):', usage);
    return usage;
  }

  /**
   * Get directory size in MB
   */
  private static getDirectorySize(dirPath: string): number {
    let totalSize = 0;

    const files = fs.readdirSync(dirPath);
    files.forEach(file => {
      const filePath = path.join(dirPath, file);
      const stats = fs.statSync(filePath);

      if (stats.isDirectory()) {
        totalSize += this.getDirectorySize(filePath);
      } else {
        totalSize += stats.size;
      }
    });

    return Math.round(totalSize / (1024 * 1024) * 100) / 100; // Convert to MB
  }
}
