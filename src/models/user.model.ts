import bcrypt from "bcryptjs";

export interface User {
  id: string;
  email: string;
  passwordHash: string;
}

const users: User[] = []; // pretend this is a DB

export const UserModel = {
  async create(email: string, password: string): Promise<User> {
    const passwordHash = await bcrypt.hash(password, 10);
    const user: User = {
      id: (users.length + 1).toString(),
      email,
      passwordHash
    };
    users.push(user);
    return user;
  },

  async findByEmail(email: string): Promise<User | undefined> {
    return users.find(u => u.email === email);
  },

  async findById(id: string): Promise<User | undefined> {
    return users.find(u => u.id === id);
  }
};
