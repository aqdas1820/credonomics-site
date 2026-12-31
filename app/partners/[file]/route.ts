import { PARTNER_LOGOS } from '../partner-logos-data'

export const dynamic = 'force-static'

export function generateStaticParams() {
  return Object.keys(PARTNER_LOGOS).map((file) => ({ file }))
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params
  const logo = PARTNER_LOGOS[file]
  if (!logo) {
    return new Response('Not found', { status: 404 })
  }
  const body = Buffer.from(logo.base64, 'base64')
  return new Response(body, {
    headers: {
      'Content-Type': logo.contentType,
      'Content-Length': String(body.length),
      'Cache-Control': 'public, max-age=31536000, immutable',
      'Content-Disposition': `inline; filename="${file}"`,
    },
  })
}
