import { CreateProfilePhotoUploadUrlController } from "../controllers/createProfilePhotoUploadUrlController";
import { CreateProfilePhotoUploadUrlUseCase } from "../useCases/createProfilePhotoUploadUrlUseCase";

export function makeCreateProfilePhotoUploadUrlController() {
  const createProfilePhotoUploadUrlUseCase = new CreateProfilePhotoUploadUrlUseCase();

  return new CreateProfilePhotoUploadUrlController(createProfilePhotoUploadUrlUseCase);
}
