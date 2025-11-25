import { UserRepository } from "../repositories/user.repository";
import { CreateUserDtoType, UpdateUserDtoType } from "../dtos/user.dto";

export class UserService {
  constructor(private repo = new UserRepository()) {}

  getUsers() {
    return this.repo.findAll();
  }

  getUser(id: string) {
    return this.repo.findById(id);
  }

  createUser(data: CreateUserDtoType) {
    if (this.repo.findById(data.id)) return "User ID already exists";
    if (this.repo.findByEmail(data.email)) return "Email already exists";
    if (this.repo.findByUsername(data.username)) return "Username already exists";

    return this.repo.create(data);
  }

  updateUser(id: string, data: UpdateUserDtoType) {
    const user = this.repo.findById(id);
    if (!user) return "User not found";

    if (this.repo.findByEmail(data.email) && user.email !== data.email)
      return "Email already exists";

    if (this.repo.findByUsername(data.username) && user.username !== data.username)
      return "Username already exists";

    return this.repo.update(id, data);
  }

  deleteUser(id: string) {
    if (!this.repo.findById(id)) return false;
    this.repo.delete(id);
    return true;
  }
}
