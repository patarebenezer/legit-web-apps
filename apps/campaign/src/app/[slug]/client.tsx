'use client'

import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@/components'
import { BannerImage } from '@/configs/images'
import { CAMPAIGN_BASE_URL } from '@/configs'
import { handleURL, validateURL } from '@/utils'

type Props = {
  campaign: any
}

const handleButtonClick = async (detailId: string) => {
  try {
    const res = await fetch(`${CAMPAIGN_BASE_URL}/${detailId}/click`, { method: 'POST', cache: 'no-store' })
    const data = await res.json()
    console.log(data)
  } catch (error) {
    console.error(error)
  }
}

export default async function Client({ campaign }: Props) {
  const foomaButton = campaign?.buttons?.find((e: any) => e?.type === 'FOOMA')
  const otherButtons = campaign?.buttons?.filter((e: any) => e?.type !== 'FOOMA') || []

  return (
    <div className='flex flex-col max-w-[480px] mx-auto w-screen container gap-8 pb-8'>
      <div className='relative aspect-video w-full overflow-hidden rounded-bl-3xl rounded-br-3xl h-[234px]'>
        <Image
          src={validateURL(campaign?.headerImage) ? campaign?.headerImage : BannerImage}
          fill
          alt='fooma-banner'
          className='object-fill'
        />
      </div>

      {/* MARK: title & desc */}

      <div
        className='flex flex-col justify-center items-center gap-3 px-8 text-center'
        style={{ color: campaign?.titleDescriptionColor }}
      >
        <p className='font-semibold text-2xl'>{campaign?.title}</p>
        <p className='text-sm'>{campaign?.description}</p>
      </div>

      <div className='px-8 flex flex-col gap-6'>
        {Boolean(foomaButton) && (
          <Link
            href={handleURL(foomaButton?.link)}
            onClick={async () => {
              handleButtonClick(foomaButton?.id)
            }}
            target='_blank'
            rel='noopener noreferrer'
          >
            <Button
              fullwidth
              className='uppercase transform active:scale-95 transition-transform'
              style={{ backgroundColor: foomaButton?.buttonBackgroundColor, color: foomaButton?.buttonFontColor }}
            >
              {foomaButton?.text}
            </Button>
          </Link>
        )}

        {otherButtons?.map((e: any) => (
          <Link
            key={e?.id}
            href={handleURL(e?.link)}
            onClick={async () => {
              handleButtonClick(e?.id)
            }}
            target='_blank'
            rel='noopener noreferrer'
          >
            <Button
              className='uppercase transform active:scale-95 transition-transform'
              fullwidth
              buttonType='secondary'
              style={{ backgroundColor: e?.buttonBackgroundColor, color: e?.buttonFontColor }}
            >
              {e?.text}
            </Button>
          </Link>
        ))}
      </div>
    </div>
  )
}
