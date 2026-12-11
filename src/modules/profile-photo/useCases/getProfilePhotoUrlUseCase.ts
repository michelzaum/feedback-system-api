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
      process.env.PROFILE_PHOTO_GET_API_URL ??
        "https://83jqgu7v16.execute-api.us-east-1.amazonaws.com/default/getUserProfilePhotoPresignedUrl",
    );
    apiUrl.searchParams.set("filename", user.fileKey);

    const response = await fetch(apiUrl, { method: "GET" });

    if (!response.ok) {
      throw new Error("Unable to get profile photo URL");
    }

    const result = (await response.json()) as { signedUrl: string };

    if (typeof result.signedUrl !== "string" || result.signedUrl.length === 0) {
      throw new Error("Invalid profile photo URL response");
    }

    return { signedUrl: result.signedUrl, fileKey: user.fileKey };
  }
}
