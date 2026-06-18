import { Injectable, signal } from '@angular/core';
import { UploadRecord } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UploadService {
  private logsSignal = signal<UploadRecord[]>([]);
  readonly logs = this.logsSignal.asReadonly();

  /**
   * Validates a file against the user's allowed type.
   * Checks both file extension AND MIME type (double validation).
   */
  validateFile(file: File, allowedExt: string, allowedMime: string): string | null {
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext !== allowedExt.toLowerCase()) {
      return `Invalid file extension. Only .${allowedExt.toUpperCase()} files are allowed.`;
    }
    if (file.type !== allowedMime) {
      return `Invalid file type. Only ${allowedExt.toUpperCase()} files are allowed.`;
    }
    return null; // valid
  }

  /**
   * Simulates saving the file and logging the upload.
   * In a real backend this would POST to an API.
   */
  recordUpload(record: UploadRecord): void {
    this.logsSignal.update(logs => [record, ...logs]);
  }

  formatBytes(bytes: number): string {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
}
