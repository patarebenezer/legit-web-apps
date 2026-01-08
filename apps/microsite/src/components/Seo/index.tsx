/* eslint-disable operator-linebreak */
import { ImageCoverIsmaya } from '@configs/Constants'
import { NextSeo } from 'next-seo'

interface IProps {
  seoTitle: string
  seoDesc: string
  seoSlug: string
  seoCoverImage?: string
  seoLang: string
}
export default function Seo(props: IProps) {
  const { seoTitle = '', seoDesc = '', seoLang = 'en', seoSlug = 'home' } = props
  return (
    <>
      <NextSeo
        title={`${seoTitle} - Ismaya creating the good life`}
        description={`${seoDesc}`}
        canonical={`${process.env.NEXT_PUBLIC_SITE_URL}/${seoLang}/${seoSlug}`}
        openGraph={{
          type: 'website',
          url: process.env.NEXT_PUBLIC_SITE_URL,
          title: `${seoTitle} - Ismaya creating the good life`,
          description: `${seoDesc} - Ismaya creating the good life, ISMAYA LIFESTYLE MEMBERS PROGRAM is an exclusive loyalty program that provides exciting benefits and ultimate privileges, made available to loyal members, such as yourself.`,
          locale: 'id',
          images: [
            {
              url: ImageCoverIsmaya
            },
            {
              url: ImageCoverIsmaya
            }
          ],
          site_name: process.env.NEXT_PUBLIC_SITE_URL
        }}
      />
    </>
  )
}
