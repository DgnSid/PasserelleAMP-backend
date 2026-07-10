import { createParamDecorator, ExecutionContext } from '@nestjs/common';

interface RequestWithAdmin {
  user: { id: string; email: string };
}

export const CurrentAdmin = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<RequestWithAdmin>();
    return request.user;
  },
);
