import { NextSeo, DefaultSeoProps } from 'next-seo'
import { useRouter } from 'next/router'
import { SITE_DESCRIPTION, ENV } from '@/constants'

interface SEOProps extends DefaultSeoProps {
  title: string
  description?: string
  canonical?: string
  keywords?: string[]
  openGraphImage?: {
    url: string
    width?: number
    height?: number
    alt?: string
  }
  ogType?: string
}

const SEO = (props: SEOProps) => {
  const {
    title,
    ogType = 'website',
    description = SITE_DESCRIPTION,
    canonical,
    openGraphImage,
    keywords = [],
    ...rest
  } = props

  const router = useRouter()

  const siteName = 'Fooma'
  const siteUrl = ENV.PUBLIC_SITE || 'http://localhost:3007/'

  const pageTitle = title ? `${title} | ${siteName}` : siteName
  const pageUrl = `${siteUrl}${router.asPath}`

  return (
    <NextSeo
      title={pageTitle}
      description={description}
      canonical={canonical}
      openGraph={{
        type: ogType,
        url: pageUrl,
        site_name: siteName,
        title: pageTitle,
        description,
        images: openGraphImage ? [openGraphImage] : undefined
      }}
      additionalMetaTags={[
        {
          name: 'keywords',
          content: keywords?.join(', ')
        }
      ]}
      {...rest}
    />
  )
}

export default SEO
