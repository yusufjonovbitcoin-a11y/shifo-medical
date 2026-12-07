import { timingSafeEqual } from 'node:crypto';
import { GET as getAnalytics } from './analytics';
import { POST as sendChat } from './chat';
import { POST as sendTelegram } from './telegram';

const routes = {
  '/api/analytics': { method: 'GET', handle: getAnalytics },
  '/api/chat': { method: 'POST', handle: sendChat },
  '/api/telegram/send': { method: 'POST', handle: sendTelegram },
} as const;

export default {
  async fetch(request: Request) {
    const expected = Buffer.from(process.env.SHIFO_NEON_GATEWAY_KEY ?? '');
    const supplied = Buffer.from(request.headers.get('x-shifo-key') ?? '');
    if (!expected.length || supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const pathname = new URL(request.url).pathname;
    if (!Object.hasOwn(routes, pathname)) {
      return Response.json({ error: 'Not found' }, { status: 404 });
    }

    const route = routes[pathname as keyof typeof routes];
    const head = request.method === 'HEAD' && route.method === 'GET';
    if (!head && request.method !== route.method) {
      const allow = route.method === 'GET' ? 'GET, HEAD' : route.method;
      return new Response(null, { status: 405, headers: { Allow: allow } });
    }

    const response = await route.handle(request);
    return head ? new Response(null, { status: response.status, headers: response.headers }) : response;
  },
};
