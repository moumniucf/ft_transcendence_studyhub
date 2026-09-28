import { Role } from "../generated/prisma/enums.js";

export type PayloadType = {
  id: string;
  role: Role;
}