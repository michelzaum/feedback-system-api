import { BaseUseCase } from "../../../shared/useCases/BaseUseCase";
import type { IUserRepository } from "../../user/repositories/interfaces/IUserRepository";
import type {
  IGetProfilePhotoUrlRequest,
  IGetProfilePhotoUrlResponse,
} from "../interfaces/IGetProfilePhotoUrl";

export class GetProfilePhotoUrlUseCase extends BaseUseCase<
  IGetProfilePhotoUrlRequest,
  IGetProfilePhotoUrlResponse | null
> {
  constructor(private readonly userRepository: IUserRepository) {
    super();
  }

  protected async executeInternal(
    data: IGetProfilePhotoUrlRequest,
  ): Promise<IGetProfilePhotoUrlResponse | null> {
    const user = await this.userRepository.findById(data.userId);

    if (!user?.fileKey) {
      return null;
    }

    const apiUrl = new URL(
      process.env.PROFILE_PHOTO_GET_API_URL ||
        "https://ymkgpuxx15.execute-api.us-east-1.amazonaws.com/default/getUserProfilePhotoPresignedUrl",
    );
    apiUrl.searchParams.set("filename", user.fileKey);

    const response = await fetch(apiUrl, { method: "GET" });

    if (!response.ok) {
      await this.userRepository.clearProfilePhotoKey(data.userId);
      return null;
    }

    const result = (await response.json()) as { url?: string };

    if (typeof result.url !== "string" || result.url.length === 0) {
      await this.userRepository.clearProfilePhotoKey(data.userId);
      return null;
    }

    return { signedUrl: result.url, fileKey: user.fileKey };
  }
}
