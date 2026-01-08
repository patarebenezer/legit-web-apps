import { Facebook, Instagram, Twitter, Tiktok, FnbImage } from '@/configs/Images'

export const WA_CS = '6281219197644'

export const ONE_LINK_FOOMA = 'https://fooma.onelink.me/LFAt/GetFoomaNow'

export const SOCIAL_LIST = [
  {
    title: 'Facebook',
    url: 'https://www.facebook.com/id.fooma',
    icon: Facebook
  },
  {
    title: 'Instagram',
    url: 'https://www.instagram.com/fooma_id',
    icon: Instagram
  },
  {
    title: 'Twitter',
    url: 'https://www.twitter.com/fooma_id',
    icon: Twitter
  },
  {
    title: 'Tiktok',
    url: 'https://www.tiktok.com/@fooma_id',
    icon: Tiktok
  }
]

export const SITE_DESCRIPTION =
  'JOIN THE REVOLUTION Introducing FOOMA, the ultimate F&B experience app! Say goodbye to bland and boring dining experiences, and hello to personalised recommendations and seamless discovery. Our app uses cutting-edge technology to curate your F&B playlist. Download now and start discovering the joy of music and food, tailored to your unique tastes and preferences. THE POWER OF PERSONALIZED RECOMMENDATIONS'

export const ENV = {
  PUBLIC_API: process.env.NEXT_PUBLIC_API_HOST,
  PUBLIC_SITE: process.env.NEXT_PUBLIC_SITE_URL
}

export const FALLBACK_IMAGE = FnbImage

export const PAGE_SIZE = 8
