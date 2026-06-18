import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UploadService } from '../../services/upload.service';
import { UploadRecord } from '../../models/user.model';

type UploadStatus = 'idle' | 'selected' | 'success' | 'error';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.scss']
})
export class UploadComponent {
  selectedFile = signal<File | null>(null);
  status = signal<UploadStatus>('idle');
  message = signal('');
  isDragging = signal(false);

  user = computed(() => this.auth.currentUser());

  constructor(
    public auth: AuthService,
    public uploadService: UploadService,
    private router: Router
  ) {}

  get allowedExt(): string {
    return this.user()?.allowedFileType ?? '';
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragging.set(true);
  }

  onDragLeave(): void {
    this.isDragging.set(false);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragging.set(false);
    const file = event.dataTransfer?.files[0];
    if (file) this.handleFile(file);
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) this.handleFile(file);
    input.value = '';
  }

  handleFile(file: File): void {
    const u = this.user();
    if (!u) return;

    const validationError = this.uploadService.validateFile(
      file,
      u.allowedFileType,
      u.allowedMimeType
    );

    if (validationError) {
      this.status.set('error');
      this.message.set(validationError);
      this.selectedFile.set(null);
    } else {
      this.selectedFile.set(file);
      this.status.set('selected');
      this.message.set(`File selected successfully: ${file.name}`);
    }
  }

  upload(): void {
    const file = this.selectedFile();
    const u = this.user();
    if (!file || !u) return;

    // Double-check on upload (simulates server-side re-validation)
    const validationError = this.uploadService.validateFile(
      file,
      u.allowedFileType,
      u.allowedMimeType
    );

    if (validationError) {
      this.status.set('error');
      this.message.set(validationError);
      return;
    }

    const record: UploadRecord = {
      userId: u.id,
      username: u.username,
      fileName: file.name,
      fileType: file.type,
      fileSize: file.size,
      uploadedAt: new Date(),
      status: 'success'
    };

    this.uploadService.recordUpload(record);
    this.status.set('success');
    this.message.set(`"${file.name}" uploaded successfully and logged.`);
    this.selectedFile.set(null);
  }

  clearSelection(): void {
    this.selectedFile.set(null);
    this.status.set('idle');
    this.message.set('');
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  formatBytes(n: number): string {
    return this.uploadService.formatBytes(n);
  }
}
