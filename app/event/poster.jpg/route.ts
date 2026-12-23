import { POSTER_JPEG_BASE64 } from './poster-data'

export const dynamic = 'force-static'

export function GET() {
  const body = Buffer.from(POSTER_JPEG_BASE64, 'base64')
  return new Response(body, {
    headers: {
      'Content-Type': 'image/jpeg',
      'Content-Length': String(body.length),
      'Cache-Control': 'public, max-age=31536000, immutable',
      'Content-Disposition': 'inline; filename="family-financial-literacy-1jan2027.jpg"',
    },
  })
}
