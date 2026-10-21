export class ApiError extends Error {
  constructor(
    public code: string,
    message: string,
    public details?: string[],
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export type User = {
  id: string;
  username: string;
  email: string;
  role: "admin" | "user";
  avatar: string;
  isBlocked: boolean;
  createdAt: string;
  updatedAt: string;
};

