import {
  NextRequest,
  NextResponse,
} from 'next/server'
import {
  getIpoDetailBySlug,
} from '../../../ipo/lib/ipo-detail-normalizer'


type RouteContext = {
  params: Promise<{
    slug: string
  }>
}

export async function GET(
  _request: NextRequest,
  context: RouteContext,
) {
  const { slug } = await context.params
  const detail = getIpoDetailBySlug(slug)

  if (!detail) {
    return NextResponse.json(
      {
        error: 'IPO not found',
        slug,
      },
      {
        status: 404,
        headers: {
          'Cache-Control':
            'public, s-maxage=60, stale-while-revalidate=3600',
        },
      },
    )
  }

  return NextResponse.json(
    detail,
    {
      headers: {
        'Cache-Control':
          'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    },
  )
}