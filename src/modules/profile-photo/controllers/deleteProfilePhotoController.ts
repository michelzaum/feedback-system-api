import type { Request, Response } from "express";
import type { DeleteProfilePhotoUseCase } from "../useCases/deleteProfilePhotoUseCase";

export class DeleteProfilePhotoController {
  constructor(private readonly deleteProfilePhotoUseCase: DeleteProfilePhotoUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      await this.deleteProfilePhotoUseCase.execute(request.userId!);
      return response.status(204).send();
    } catch {
      return response.status(502).json({ error: "Unable to delete profile photo" });
    }
  }
}
