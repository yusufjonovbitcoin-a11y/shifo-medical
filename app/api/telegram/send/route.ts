import { proxyToNeon } from '../../neon-proxy';

export function POST(request: Request) {
  return proxyToNeon(request, '/api/telegram/send');
}
