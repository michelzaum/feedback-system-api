export interface IProfilePhotoUploadUrlRequest {
  userId: string;
  fileName: string;
  contentType: string;
}

export interface IProfilePhotoUploadUrlResponse {
  signedUrl: string;
  fileKey: string;
}
