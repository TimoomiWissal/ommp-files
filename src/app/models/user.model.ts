export interface User {
  id: number;
  username: string;
  password: string; // hashed in a real backend
  allowedFileType: string;       // e.g. 'pdf', 'jpg', 'txt', 'png', 'docx'
  allowedMimeType: string;       // e.g. 'application/pdf'
  displayName: string;
}

export const USERS: User[] = [
  {
    id: 1,
    username: 'user_pdf',
    password: 'pass_pdf',
    allowedFileType: 'pdf',
    allowedMimeType: 'application/pdf',
    displayName: 'PDF Uploader'
  },
  {
    id: 2,
    username: 'user_jpg',
    password: 'pass_jpg',
    allowedFileType: 'jpg',
    allowedMimeType: 'image/jpeg',
    displayName: 'JPG Uploader'
  },
  {
    id: 3,
    username: 'user_txt',
    password: 'pass_txt',
    allowedFileType: 'txt',
    allowedMimeType: 'text/plain',
    displayName: 'TXT Uploader'
  },
  {
    id: 4,
    username: 'user_png',
    password: 'pass_png',
    allowedFileType: 'png',
    allowedMimeType: 'image/png',
    displayName: 'PNG Uploader'
  },
  {
    id: 5,
    username: 'user_docx',
    password: 'pass_docx',
    allowedFileType: 'docx',
    allowedMimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    displayName: 'DOCX Uploader'
  }
];

export interface UploadRecord {
  userId: number;
  username: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  uploadedAt: Date;
  status: 'success' | 'rejected';
}
