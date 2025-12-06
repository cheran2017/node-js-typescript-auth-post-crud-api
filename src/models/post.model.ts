export interface Post {
  id: string;
  title: string;
  content: string;
  userId: string;
}

const posts: Post[] = [];

export const PostModel = {
  async create(data: Omit<Post, "id">): Promise<Post> {
    const post: Post = { id: (posts.length + 1).toString(), ...data };
    posts.push(post);
    return post;
  },

  async findAll(): Promise<Post[]> {
    return posts;
  },

  async findById(id: string): Promise<Post | undefined> {
    return posts.find(p => p.id === id);
  },

  async update(id: string, data: Partial<Omit<Post, "id" | "userId">>): Promise<Post | null> {
    const post = posts.find(p => p.id === id);
    if (!post) return null;
    Object.assign(post, data);
    return post;
  },

  async delete(id: string): Promise<boolean> {
    const index = posts.findIndex(p => p.id === id);
    if (index === -1) return false;
    posts.splice(index, 1);
    return true;
  }
};
