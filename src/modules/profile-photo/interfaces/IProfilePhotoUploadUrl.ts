export interface IProfilePhotoUploadUrlRequest {
  userId: string;
  fileName: string;
}

export interface IProfilePhotoUploadUrlResponse {
  signedUrl: string;
  fileKey: string;
}
