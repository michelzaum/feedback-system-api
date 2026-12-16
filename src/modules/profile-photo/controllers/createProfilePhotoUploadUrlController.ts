import type { Request, Response } from "express";
import type { CreateProfilePhotoUploadUrlUseCase } from "../useCases/createProfilePhotoUploadUrlUseCase";
import type { ICreateProfilePhotoUploadUrlRequestBody } from "./interfaces/ICreateProfilePhotoUploadUrlRequestBody";

export class CreateProfilePhotoUploadUrlController {
  constructor(private readonly createProfilePhotoUploadUrlUseCase: CreateProfilePhotoUploadUrlUseCase) {}

  async handle(
    request: Request<{}, {}, ICreateProfilePhotoUploadUrlRequestBody>,
    response: Response,
  ) {
    const { fileName, contentType } = request.body;

    if (typeof fileName !== "string" || fileName.length === 0) {
      return response.status(400).json({ error: "fileName is required" });
    }

    if (typeof contentType !== "string" || contentType.length === 0) {
      return response.status(400).json({ error: "contentType is required" });
    }

    try {
      const result = await this.createProfilePhotoUploadUrlUseCase.execute({
        userId: request.userId!,
        fileName,
        contentType,
      });

      return response.json(result);
    } catch {
      return response.status(502).json({ error: "Unable to create profile photo upload URL" });
    }
  }
}
