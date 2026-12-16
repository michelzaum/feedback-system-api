import { BaseUseCase } from "../../../shared/useCases/BaseUseCase";
import type {
  IProfilePhotoUploadUrlRequest,
  IProfilePhotoUploadUrlResponse,
} from "../interfaces/IProfilePhotoUploadUrl";
import type { IUserRepository } from "../../user/repositories/interfaces/IUserRepository";

export class CreateProfilePhotoUploadUrlUseCase extends BaseUseCase<
  IProfilePhotoUploadUrlRequest,
  IProfilePhotoUploadUrlResponse
> {
  constructor(private readonly userRepository: IUserRepository) {
    super();
  }

  protected async executeInternal(
    data: IProfilePhotoUploadUrlRequest,
  ): Promise<IProfilePhotoUploadUrlResponse> {
    const apiUrl =
      process.env.PROFILE_PHOTO_UPLOAD_API_URL!;

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fileName: data.fileName,
        contentType: data.contentType,
      }),
    });

    if (!response.ok) {
      throw new Error("Unable to create profile photo upload URL");
    }

    const result = (await response.json()) as IProfilePhotoUploadUrlResponse;

    if (!result.signedUrl || !result.fileKey) {
      throw new Error("Invalid profile photo upload URL response");
    }

    await this.userRepository.updateProfilePhotoKey(data.userId, result.fileKey);

    return result;
  }
}
