import { BaseUseCase } from "../../../shared/useCases/BaseUseCase";
import type { IUserRepository } from "../../user/repositories/interfaces/IUserRepository";
import type {
  IGetProfilePhotoUrlRequest,
  IGetProfilePhotoUrlResponse,
} from "../interfaces/IGetProfilePhotoUrl";
import { getProfilePhotoSignedUrl } from "../services/getProfilePhotoSignedUrl";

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

    const signedUrl = await getProfilePhotoSignedUrl(user.fileKey);

    if (!signedUrl) {
      await this.userRepository.clearProfilePhotoKey(data.userId);
      return null;
    }

    return { signedUrl, fileKey: user.fileKey };
  }
}
