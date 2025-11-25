import { Request, Response } from "express";
import { UserService } from "../services/user.service";
import { CreateUserDto, UpdateUserDto } from "../dtos/user.dto";

export class UserController {
  private service = new UserService();

  getUsers = (req: Request, res: Response) => {
    return res.json(this.service.getUsers());
  };

  getUser = (req: Request, res: Response) => {
    const user = this.service.getUser(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });
    return res.json(user);
  };

  createUser = (req: Request, res: Response) => {
    const parsed = CreateUserDto.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.flatten() });
    }

    const result = this.service.createUser(parsed.data);

    if (typeof result === "string") {
      return res.status(409).json({ error: result });
    }

    return res.status(201).json(result);
  };

  updateUser = (req: Request, res: Response) => {
    const parsed = UpdateUserDto.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.flatten() });
    }

    const result = this.service.updateUser(req.params.id, parsed.data);

    if (result === "User not found") {
      return res.status(404).json({ error: result });
    }

    if (typeof result === "string") {
      return res.status(409).json({ error: result });
    }

    return res.json(result);
  };

  deleteUser = (req: Request, res: Response) => {
    const ok = this.service.deleteUser(req.params.id);
    if (!ok) return res.status(404).json({ error: "User not found" });
    return res.status(204).send();
  };
}
