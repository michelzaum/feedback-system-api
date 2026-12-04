export interface IProfilePhotoUploadUrlRequest {
  userId: string;
  contentType: string;
}

export interface IProfilePhotoUploadUrlResponse {
  uploadUrl: string;
  key: string;
}
