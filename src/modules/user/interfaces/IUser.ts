export interface IUser {
  id: string;
  name: string;
  email: string;
  fileKey?: string | null;
  password_hash?: string;
  createdAt: Date;
}
