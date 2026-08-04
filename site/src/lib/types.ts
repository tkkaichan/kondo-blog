export interface CategoryRef {
  title: string
  slug: string
}

export interface Post {
  title: string
  slug: string
  publishedAt: string
  excerpt?: string
  mainImage?: unknown
  category?: CategoryRef
  body?: unknown
}

export interface CareerItem {
  period: string
  description: string
}

export interface PageDoc {
  title: string
  slug: string
  body?: unknown
  photo?: unknown
  comment?: string
  career?: CareerItem[]
  initiatives?: unknown
  snsLinks?: SnsLink[]
}

export interface StorySection {
  enLabel: string
  title: string
  body: string
  image?: unknown
  linkLabel?: string
  linkHref?: string
}

export interface NavItem {
  label: string
  href: string
}

export interface SnsLink {
  label: string
  url: string
}

export interface SiteSettings {
  siteTitle: string
  description?: string
  navItems: NavItem[]
  kvImage?: unknown
  kvCopy: string
  storySections: StorySection[]
  kuriCalendar: {
    position: number
    stages: string[]
    status: string
  }
}
