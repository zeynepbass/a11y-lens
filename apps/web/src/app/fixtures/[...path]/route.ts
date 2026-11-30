import { readFixtureFile } from '@a11y-lens/fixtures';

type Context = { params: Promise<{ path: string[] }> };

export const GET = async (_request: Request, { params }: Context): Promise<Response> => {
  const { path } = await params;
  const file = readFixtureFile(`/${path.join('/')}`);
  if (!file) return new Response('Not found', { status: 404 });
  return new Response(new Uint8Array(file.body), {
    headers: {
      'content-type': file.contentType,
      'cache-control': 'public, max-age=3600',
      'x-robots-tag': 'noindex',
    },
  });
};
