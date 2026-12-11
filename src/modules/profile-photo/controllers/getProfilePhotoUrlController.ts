import type { Request, Response } from "express";
import type { GetProfilePhotoUrlUseCase } from "../useCases/getProfilePhotoUrlUseCase";

export class GetProfilePhotoUrlController {
  constructor(private readonly getProfilePhotoUrlUseCase: GetProfilePhotoUrlUseCase) {}

  async handle(request: Request, response: Response) {
    try {
      const result = await this.getProfilePhotoUrlUseCase.execute({
        userId: request.userId!,
      });

      if (!result) {
        return response.status(404).json({ error: "Profile photo not found" });
      }

      return response.json(result);
    } catch {
      return response.status(502).json({ error: "Unable to get profile photo URL" });
    }
  }
}
