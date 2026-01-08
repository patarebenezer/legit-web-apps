import { Metadata } from 'next'
import { PUBLIC_URL } from '.'

export const SITE_DESCRIPTION =
  'JOIN THE REVOLUTION Introducing FOOMA, the ultimate F&B experience app! Say goodbye to bland and boring dining experiences, and hello to personalised recommendations and seamless discovery. Our app uses cutting-edge technology to curate your F&B playlist. Download now and start discovering the joy of music and food, tailored to your unique tastes and preferences. THE POWER OF PERSONALIZED RECOMMENDATIONS'

export const SITE_TITLE = 'Fooma Campaign'

export const DEFAULT_METADATA: Metadata = {
  title: {
    template: '%s | Fooma Campaign',
    default: SITE_TITLE // a default is required when creating a template
  },
  metadataBase: new URL(PUBLIC_URL),
  description: SITE_DESCRIPTION,
  colorScheme: 'dark',
  themeColor: 'black',
  keywords: ['Ismaya', 'Fooma'],
  manifest: `${PUBLIC_URL}/manifest.json`, // TODO: Create manifest.json
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1
  },
  category: 'food',
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: PUBLIC_URL,
    siteName: SITE_TITLE,
    images: [
      {
        url: `${PUBLIC_URL}/next.svg`, // TODO:
        width: 800,
        height: 600
      },
      {
        url: `${PUBLIC_URL}/next.svg`, // TODO:
        width: 1800,
        height: 1600,
        alt: 'Fooma'
      }
    ],
    locale: 'en_US',
    type: 'website'
  }
}
