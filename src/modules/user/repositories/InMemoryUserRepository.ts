import type { ICreateUserRepositoryInput } from "./interfaces/ICreateUserRepository";
import type { IUser } from "../interfaces/IUser";
import type { IUserRepository } from "./interfaces/IUserRepository";

// In-memory variant has no organization, membership or refresh-token data,
// so deleteAccount can only remove the user record itself.

export class InMemoryUserRepository implements IUserRepository {
  private users: IUser[] = [];

  create(data: ICreateUserRepositoryInput): Promise<IUser> {
    const user: IUser = {
      id: this.users.length.toString(),
      name: data.name,
      email: data.email,
      password_hash: data.password_hash,
      createdAt: new Date(),
    };

    this.users.push(user);
    return Promise.resolve(user);
  }

  update(
    id: string,
    data: Partial<ICreateUserRepositoryInput>,
  ): Promise<IUser | undefined> {
    const user = this.users.find((item) => item.id === id);

    if (!user) {
      return Promise.resolve(undefined);
    }

    user.name = data.name ?? user.name;
    user.email = data.email ?? user.email;

    return Promise.resolve(user);
  }

  updateProfilePhotoKey(userId: string, fileKey: string): Promise<void> {
    const user = this.users.find((item) => item.id === userId);

    if (user) {
      user.fileKey = fileKey;
    }

    return Promise.resolve();
  }

  clearProfilePhotoKey(userId: string): Promise<void> {
    const user = this.users.find((item) => item.id === userId);

    if (user) {
      user.fileKey = null;
    }

    return Promise.resolve();
  }

  delete(id: string): Promise<void> {
    this.users = this.users.filter((item) => item.id !== id);
    return Promise.resolve();
  }

  deleteAccount(userId: string): Promise<void> {
    this.users = this.users.filter((item) => item.id !== userId);
    return Promise.resolve();
  }

  findById(id: string): Promise<IUser | null> {
    const user = this.users.find((user) => user.id === id) || null;
    return Promise.resolve(user);
  }

  findByEmail(email: string): Promise<IUser | null> {
    const user = this.users.find((user) => user.email === email) || null;
    return Promise.resolve(user);
  }
}
