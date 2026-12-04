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

    if (typeof fileName !== "string" || !fileName.trim()) {
      return response.status(400).json({ error: "A file name is required" });
    }

    if (typeof contentType !== "string" || !contentType.startsWith("image/")) {
      return response.status(400).json({ error: "An image content type is required" });
    }

    try {
      const result = await this.createProfilePhotoUploadUrlUseCase.execute({
        userId: request.userId!,
        fileName: fileName.trim(),
        contentType,
      });

      return response.json(result);
    } catch {
      return response.status(502).json({ error: "Unable to create profile photo upload URL" });
    }
  }
}
