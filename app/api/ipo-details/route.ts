import { NextResponse } from 'next/server'
import {
  getIpoDetailIndex,
} from '../../ipo/lib/ipo-detail-normalizer'


export async function GET() {
  const issues = getIpoDetailIndex()

  return NextResponse.json(
    {
      count: issues.length,
      issues,
    },
    {
      headers: {
        'Cache-Control':
          'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    },
  )
}