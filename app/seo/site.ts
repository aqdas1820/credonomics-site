import type { Metadata } from 'next'

export const SITE_URL = 'https://www.credonomics.in'
export const BRAND_NAME = 'CredoNomics'
export const SITE_NAME = 'CredoNomics Investment Solutions'
export const SITE_TITLE =
  'CredoNomics Investment Solutions | Financial Research & Intelligence'
export const SITE_DESCRIPTION =
  'CredoNomics Investment Solutions is an India-focused financial research and intelligence platform covering IPO intelligence, mutual-fund portfolio analytics, credit-card economics and transparent decision tools.'

const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
  process.env.GOOGLE_SITE_VERIFICATION ||
  ''

export type PageMetadataOptions = {
  /** Page title, without the root template suffix (e.g. 'Price Alerts'). */
  title: string
  description: string
  /** Canonical path for this page, e.g. '/markets'. Also used as og:url. */
  path: string
  type?: 'website' | 'article'
  /** Overrides for the social title/description when they intentionally
   *  differ from the page title/description. */
  openGraphTitle?: string
  openGraphDescription?: string
  publishedTime?: string
  modifiedTime?: string
  robots?: Metadata['robots']
  keywords?: Metadata['keywords']
}

/**
 * Complete per-page metadata: canonical, Open Graph and Twitter tags are
 * always derived from the page's own title/description/path, and the
 * og:image / twitter:image are always present.
 *
 * This exists because Next.js merges metadata shallowly: a page that sets
 * `openGraph` replaces the root layout's whole openGraph object (losing
 * og:image), while a page that sets none inherits the root object as-is.
 * Routing every page through this helper avoids both failure modes.
 */
export function pageMetadata(options: PageMetadataOptions): Metadata {
  const socialTitle =
    options.openGraphTitle ??
    (options.title.includes(BRAND_NAME)
      ? options.title
      : `${options.title} | ${BRAND_NAME}`)
  const socialDescription = options.openGraphDescription ?? options.description

  const shared = {
    title: options.title,
    description: options.description,
    alternates: { canonical: options.path },
    ...(options.robots ? { robots: options.robots } : {}),
    ...(options.keywords ? { keywords: options.keywords } : {}),
    twitter: {
      card: 'summary_large_image' as const,
      title: socialTitle,
      description: socialDescription,
      images: ['/twitter-image'],
    },
  }

  if (options.type === 'article') {
    return {
      ...shared,
      openGraph: {
        type: 'article',
        locale: 'en_IN',
        siteName: SITE_NAME,
        title: socialTitle,
        description: socialDescription,
        url: options.path,
        images: ['/opengraph-image'],
        ...(options.publishedTime
          ? { publishedTime: options.publishedTime }
          : {}),
        ...(options.modifiedTime
          ? { modifiedTime: options.modifiedTime }
          : {}),
      },
    }
  }

  return {
    ...shared,
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: SITE_NAME,
      title: socialTitle,
      description: socialDescription,
      url: options.path,
      images: ['/opengraph-image'],
    },
  }
}

export function mergeRootMetadata(base: Metadata = {}): Metadata {
  // Canonical and og:url are per-page values. A root-level canonical or
  // og:url is inherited by every page that does not set its own, so strip
  // them here (PR #281 removes them from app/layout.tsx as well; this keeps
  // the guarantee even if a base object reintroduces them).
  const rootBase = { ...base }
  delete rootBase.alternates

  return {
    ...rootBase,
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    title: {
      default: SITE_TITLE,
      template: `%s | ${BRAND_NAME}`,
    },
    description: SITE_DESCRIPTION,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    category: 'financial research',
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    // Deliberately no title/description/url here: Next.js fills og:title
    // and og:description from each page's own title/description (with the
    // title template applied) only when the inherited openGraph object
    // does not already carry them. Hard-coding the homepage values here
    // made almost every page share the homepage's social title and
    // description. Only the site-wide fields belong at the root.
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: SITE_NAME,
      images:
        base.openGraph?.images ??
        [{
          url: '/opengraph-image',
          alt: 'CredoNomics Investment Solutions financial research and intelligence',
        }],
    },
    // Likewise no title/description: Next.js fills twitter:title and
    // twitter:description from the resolved Open Graph values when the
    // twitter object does not already carry them, and an inherited
    // homepage title counts as carrying one.
    twitter: {
      card: 'summary_large_image',
      images: base.twitter?.images ?? ['/twitter-image'],
    },
    verification: googleVerification
      ? {
          ...(base.verification ?? {}),
          google: googleVerification,
        }
      : base.verification,
  }
}

export function mergeHomeMetadata(base: Metadata = {}): Metadata {
  const root = mergeRootMetadata(base)

  return {
    ...root,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    alternates: {
      ...(base.alternates ?? {}),
      canonical: '/',
    },
    openGraph: {
      ...(root.openGraph ?? {}),
      type: 'website',
      url: '/',
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
    },
    twitter: {
      card: 'summary_large_image',
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      images: base.twitter?.images ?? ['/twitter-image'],
    },
  }
}

export const OFFICIAL_PAGE_TITLE =
  'Official Identity | CredoNomics Investment Solutions'
export const OFFICIAL_PAGE_DESCRIPTION =
  'Official website and identity information for CredoNomics Investment Solutions at credonomics.in.'
