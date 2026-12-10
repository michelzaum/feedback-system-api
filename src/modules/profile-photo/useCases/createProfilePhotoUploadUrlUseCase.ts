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
    const apiUrl = process.env.PROFILE_PHOTO_UPLOAD_API_URL ?? "";

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fileName: data.fileName }),
    });

    if (!response.ok) {
      throw new Error("Unable to create profile photo upload URL");
    }

    return (await response.json()) as IProfilePhotoUploadUrlResponse;
  }
}
