import { createParamDecorator , ExecutionContext } from "@nestjs/common";
import { JwtPayload } from "../../common/types.js";

export const User = createParamDecorator(
  (data: keyof JwtPayload | undefined, context: ExecutionContext) => {
    const request = context.switchToHttp().getRequest();
    const payload: JwtPayload = request.user;
    return data ? payload[data] : payload;
  }
)