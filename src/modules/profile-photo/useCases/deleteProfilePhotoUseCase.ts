import { BaseUseCase } from "../../../shared/useCases/BaseUseCase";
import type { IUserRepository } from "../../user/repositories/interfaces/IUserRepository";

export class DeleteProfilePhotoUseCase extends BaseUseCase<string, void> {
  constructor(private readonly userRepository: IUserRepository) {
    super();
  }

  protected async executeInternal(userId: string): Promise<void> {
    const user = await this.userRepository.findById(userId);

    if (!user?.fileKey) {
      return;
    }

    const apiUrl = new URL(process.env.PROFILE_PHOTO_DELETE_API_URL!);

    const response = await fetch(
      apiUrl,
      {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileKey: user.fileKey }),
      },
    );

    if (!response.ok) {
      throw new Error("Unable to delete profile photo from storage");
    }

    await this.userRepository.clearProfilePhotoKey(userId);
  }
}
