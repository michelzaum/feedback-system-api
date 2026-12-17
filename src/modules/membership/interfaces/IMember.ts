export interface IMember {
  id: string;
  name: string;
  email: string;
  role: string;
  fileKey?: string | null;
  profilePhotoUrl?: string | null;
}
