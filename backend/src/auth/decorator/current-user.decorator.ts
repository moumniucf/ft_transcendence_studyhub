import { createParamDecorator , ExecutionContext } from "@nestjs/common";
import type { PayloadType } from "../../utils/types.js";

export const currentUser = createParamDecorator(
  (data, context: ExecutionContext) => {
    const request = context.switchToHttp().getRequest();
    const payload: PayloadType = request["user"];
    return payload;
  }
)