import { DefaultSeoProps } from 'next-seo'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3007/'

const config: DefaultSeoProps = {
  title: 'Fooma',
  description:
    'JOIN THE REVOLUTION Introducing FOOMA, the ultimate F&B experience app! Say goodbye to bland and boring dining experiences, and hello to personalised recommendations and seamless discovery. Our app uses cutting-edge technology to curate your F&B playlist. Download now and start discovering the joy of music and food, tailored to your unique tastes and preferences. THE POWER OF PERSONALIZED RECOMMENDATIONS',
  openGraph: {
    type: 'website',
    locale: 'en_IE',
    url: siteUrl,
    siteName: 'Fooma',
    images: [
      {
        url: `${siteUrl}/fooma.png`,
        width: 1200,
        height: 630,
        alt: 'Fooma'
      }
    ]
  },
  twitter: {
    handle: '@fooma_id',
    site: '@fooma_id',
    cardType: 'summary_large_image'
  }
}

export default config
