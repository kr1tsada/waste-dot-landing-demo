import type { IconType } from 'react-icons'

export type footerLinksType = {
  title: string
  links: {
    name: string
    url: string
    badge?: {
      title: string
      variant: string
    }
  }[]
}

export type socialLinksType = {
  title: string
  icon: IconType
  url: string
}
