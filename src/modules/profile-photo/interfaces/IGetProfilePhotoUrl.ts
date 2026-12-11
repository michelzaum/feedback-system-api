export interface IGetProfilePhotoUrlRequest {
  userId: string;
}

export interface IGetProfilePhotoUrlResponse {
  signedUrl: string;
  fileKey: string;
}
