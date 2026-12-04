import { BaseUseCase } from "../../../shared/useCases/BaseUseCase";
import type {
  IProfilePhotoUploadUrlRequest,
  IProfilePhotoUploadUrlResponse,
} from "../interfaces/IProfilePhotoUploadUrl";

export class CreateProfilePhotoUploadUrlUseCase extends BaseUseCase<
  IProfilePhotoUploadUrlRequest,
  IProfilePhotoUploadUrlResponse
> {
  protected async executeInternal(
    data: IProfilePhotoUploadUrlRequest,
  ): Promise<IProfilePhotoUploadUrlResponse> {
    const apiUrl = process.env.PROFILE_PHOTO_UPLOAD_API_URL ?? "https://api-for-upload.example";

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: data.userId,
        fileName: data.fileName,
        contentType: data.contentType,
      }),
    });

    if (!response.ok) {
      throw new Error("Unable to create profile photo upload URL");
    }

    const result = (await response.json()) as IProfilePhotoUploadUrlResponse;

    if (!result.uploadUrl || !result.key) {
      throw new Error("Invalid profile photo upload URL response");
    }

    return result;
  }
}
