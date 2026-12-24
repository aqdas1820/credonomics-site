import type { Metadata } from 'next'
import {
  OFFICIAL_PAGE_DESCRIPTION,
  OFFICIAL_PAGE_TITLE,
  pageMetadata,
} from '../seo/site'

export const metadata: Metadata = pageMetadata({
  title: OFFICIAL_PAGE_TITLE,
  description: OFFICIAL_PAGE_DESCRIPTION,
  path: '/official',
})

export default function OfficialLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}