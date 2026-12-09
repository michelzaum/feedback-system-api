export interface IProfilePhotoUploadUrlRequest {
  userId: string;
  fileName: string;
}

export interface IProfilePhotoUploadUrlResponse {
  uploadUrl: string;
  key: string;
}
