export async function proxyToNeon(request: Request, pathname: string): Promise<Response> {
  const origin = process.env.NEON_SHIFO_API_URL;
  const key = process.env.SHIFO_NEON_GATEWAY_KEY;
  if (!origin || !key) {
    return Response.json({ error: 'Xizmat vaqtincha mavjud emas' }, { status: 503 });
  }

  try {
    const upstream = new URL(pathname, origin);
    if (upstream.protocol !== 'https:') {
      throw new Error('Neon API requires HTTPS');
    }
    const response = await fetch(upstream, {
      method: request.method,
      headers: {
        'content-type': request.headers.get('content-type') ?? 'application/json',
        'x-shifo-key': key,
      },
      body: ['GET', 'HEAD'].includes(request.method) ? undefined : await request.arrayBuffer(),
      redirect: 'manual',
      cache: 'no-store',
      signal: AbortSignal.timeout(120_000),
    });
    const redirected = response.status >= 300 && response.status < 400;
    if (!redirected && response.status !== 401 && response.status !== 403) {
      return new Response(response.body, {
        status: response.status,
        headers: {
          'content-type': response.headers.get('content-type') ?? 'application/json',
          'cache-control': 'no-store',
        },
      });
    }
    console.error('Neon backend returned an unexpected status', response.status);
  } catch {
    console.error('Could not reach the Neon backend');
  }
  return Response.json({ error: 'Xizmat vaqtincha mavjud emas' }, { status: 502 });
}
