import { UserModel } from "../models/user.model";
import bcrypt from "bcryptjs";
import { signToken } from "../utils/jwt";

export const AuthService = {
  async register(email: string, password: string) {
    const exists = await UserModel.findByEmail(email);
    if (exists) {
      throw new Error("Email already registered");
    }

    const user = await UserModel.create(email, password);
    const token = signToken({ userId: user.id });

    return { user: { id: user.id, email: user.email }, token };
  },

  async login(email: string, password: string) {
    const user = await UserModel.findByEmail(email);
    if (!user) {
      throw new Error("Invalid credentials");
    }

    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      throw new Error("Invalid credentials");
    }

    const token = signToken({ userId: user.id });

    return { user: { id: user.id, email: user.email }, token };
  }
};
