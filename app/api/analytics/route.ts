import { proxyToNeon } from '../neon-proxy';

export function GET(request: Request) {
  return proxyToNeon(request, '/api/analytics');
}
