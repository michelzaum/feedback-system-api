export interface IProfilePhotoUploadUrlRequest {
  userId: string;
  fileName: string;
  contentType: string;
}

export interface IProfilePhotoUploadUrlResponse {
  uploadUrl: string;
  key: string;
}
