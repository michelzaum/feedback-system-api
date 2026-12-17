export async function getProfilePhotoSignedUrl(fileKey: string): Promise<string | null> {
  try {
    const apiUrl = new URL(
      process.env.PROFILE_PHOTO_GET_API_URL!);
    apiUrl.searchParams.set("filename", fileKey);

    const response = await fetch(apiUrl, { method: "GET" });

    if (!response.ok) {
      return null;
    }

    const result = (await response.json()) as { url?: string };
    return typeof result.url === "string" && result.url.length > 0 ? result.url : null;
  } catch {
    return null;
  }
}
