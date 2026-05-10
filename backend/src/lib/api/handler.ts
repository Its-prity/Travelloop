import { NextResponse } from 'next/server';
import { requireAuth } from '../auth/session';
import { rateLimit, RateLimitError } from '../redis/rate-limit';
import { Session } from 'next-auth';

export type AuthenticatedRouteHandler = (
  req: Request,
  ctx: { session: Session; params?: any }
) => Promise<NextResponse> | NextResponse;

export function withAuth(handler: AuthenticatedRouteHandler) {
  return async (req: Request, { params }: { params?: any } = {}) => {
    try {
      const session = await requireAuth();
      const pathname = new URL(req.url).pathname;

      await rateLimit(session.user.id as string, pathname);

      return await handler(req, { session, params });
    } catch (error: any) {
      if (error.message === 'Unauthorized') {
        return NextResponse.json({ error: 'Unauthorized', message: 'You must be logged in', code: 401 }, { status: 401 });
      }
      
      if (error instanceof RateLimitError) {
        return NextResponse.json({ error: 'Too Many Requests', message: 'Rate limit exceeded', code: 429 }, { status: 429 });
      }

      if (error.name === 'ZodError') {
        return NextResponse.json({ error: 'Validation Error', message: error.errors, code: 422 }, { status: 422 });
      }

      console.error('[API Error]:', error);
      return NextResponse.json({ error: 'Internal Server Error', message: error.message || 'Something went wrong', code: 500 }, { status: 500 });
    }
  };
}
