import { PrismaUserRepository } from "../../user/repositories/PrismaUserRepository";
import { DeleteProfilePhotoController } from "../controllers/deleteProfilePhotoController";
import { DeleteProfilePhotoUseCase } from "../useCases/deleteProfilePhotoUseCase";

export function makeDeleteProfilePhotoController() {
  const userRepository = new PrismaUserRepository();
  const deleteProfilePhotoUseCase = new DeleteProfilePhotoUseCase(userRepository);

  return new DeleteProfilePhotoController(deleteProfilePhotoUseCase);
}
