import { PrismaUserRepository } from "../../user/repositories/PrismaUserRepository";
import { GetProfilePhotoUrlController } from "../controllers/getProfilePhotoUrlController";
import { GetProfilePhotoUrlUseCase } from "../useCases/getProfilePhotoUrlUseCase";

export function makeGetProfilePhotoUrlController() {
  const userRepository = new PrismaUserRepository();
  const getProfilePhotoUrlUseCase = new GetProfilePhotoUrlUseCase(userRepository);

  return new GetProfilePhotoUrlController(getProfilePhotoUrlUseCase);
}
