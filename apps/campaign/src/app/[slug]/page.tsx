import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { AppStore, Fooma, GooglePlay } from '@/configs/images'
import { CAMPAIGN_BASE_URL, ONE_LINK_FOOMA, PUBLIC_URL, SOCIAL_LIST } from '@/configs'
import { Metadata, ResolvingMetadata } from 'next'
import Client from './client'

type Props = {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const slug = params.slug
  const campaign = await getCampaign(slug)

  const prevOpenGraph = (await parent).openGraph || {}

  return {
    title: campaign?.name,
    description: campaign?.description,
    openGraph: {
      ...prevOpenGraph,
      images: [campaign?.headerImage || `${PUBLIC_URL}/next.svg`]
    }
  }
}

async function getCampaign(slug: string) {
  const res = await fetch(`${CAMPAIGN_BASE_URL}/${slug}`, { cache: 'no-store' })
  return res.json()
}

async function getView(id: string) {
  const res = await fetch(`${CAMPAIGN_BASE_URL}/${id}/view`, { method: 'POST', cache: 'no-store' })
  return res.json()
}

export default async function Page({ params }: Props) {
  const campaign = await getCampaign(params.slug)

  if ((campaign && campaign?.status === 'DRAFT') || campaign?.message === 'DATA_NOT_EXIST') {
    notFound()
  } else {
    await getView(campaign?.campaignId)
  }

  const backgroundStyle = {
    ...(campaign?.backgroundImage
      ? {
          backgroundImage: `url(${campaign?.backgroundImage})`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          width: '100%'
        }
      : { backgroundColor: campaign?.backgroundColor })
  }

  return (
    <div className='h-screen flex flex-col' style={backgroundStyle}>
      <div className='flex flex-col max-w-[480px] mx-auto w-screen container gap-8 pb-8'>
        <Client campaign={campaign} />
      </div>

      {/* MARK: Footer */}
      <div className='px-4 py-8 flex flex-col justify-center items-center gap-[24px] mt-auto bg-scaffold-100'>
        <Image alt='fooma logo' src={Fooma} />
        <div className='flex space-x-2'>
          <Link href={ONE_LINK_FOOMA} target='_blank' rel='noopener noreferrer'>
            <Image alt='app store' src={AppStore} />
          </Link>
          <Link href={ONE_LINK_FOOMA} target='_blank' rel='noopener noreferrer'>
            <Image alt='google play' src={GooglePlay} />
          </Link>
        </div>
        <div className='flex space-x-[40px]'>
          {SOCIAL_LIST.map(e => (
            <Link key={e.title} href={e?.url} target='_blank' rel='noopener noreferrer'>
              <Image src={e.icon} alt={e.title} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
