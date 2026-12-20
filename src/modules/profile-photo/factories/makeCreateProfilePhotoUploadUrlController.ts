import { CreateProfilePhotoUploadUrlController } from "../controllers/createProfilePhotoUploadUrlController";
import { CreateProfilePhotoUploadUrlUseCase } from "../useCases/createProfilePhotoUploadUrlUseCase";
import { PrismaUserRepository } from "../../user/repositories/PrismaUserRepository";

export function makeCreateProfilePhotoUploadUrlController() {
  const userRepository = new PrismaUserRepository();
  const createProfilePhotoUploadUrlUseCase = new CreateProfilePhotoUploadUrlUseCase(userRepository);

  return new CreateProfilePhotoUploadUrlController(createProfilePhotoUploadUrlUseCase);
}
