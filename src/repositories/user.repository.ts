import { UserDocument } from "../types/user.type";

export class UserRepository {
  private users: UserDocument[] = [];

  findAll() {
    return this.users;
  }

  findById(id: string) {
    return this.users.find((u) => u.id === id);
  }

  findByEmail(email: string) {
    return this.users.find((u) => u.email === email);
  }

  findByUsername(username: string) {
    return this.users.find((u) => u.username === username);
  }

  create(data: Omit<UserDocument, "_id" | "createdAt" | "updatedAt">) {
    const doc: UserDocument = {
      ...data,
      _id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.users.push(doc);
    return doc;
  }

  update(id: string, updateData: Partial<UserDocument>) {
    const index = this.users.findIndex((u) => u.id === id);
    this.users[index] = {
      ...this.users[index],
      ...updateData,
      updatedAt: new Date(),
    };
    return this.users[index];
  }

  delete(id: string) {
    const index = this.users.findIndex((u) => u.id === id);
    this.users.splice(index, 1);
  }
}
