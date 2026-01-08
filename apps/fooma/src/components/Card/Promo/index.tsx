import Image from 'next/image'
import { useMemo } from 'react'
import { CoreUtilsNumbro } from '@fooma/utils'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'
import { useRouter } from 'next/router'

const Component: React.FC<TYPE.IProps> = ({ actionToAddMenu, data }) => {
  const router = useRouter()
  const slug = router.query.slug! ?? ''
  const paramsDownload = `?url=/${slug[0]}/${slug[1]}/${slug[2]}`

  const renderMain = useMemo(() => {
    return (
      <div
        role='button'
        onClick={() => {
          if (data?.has_stock) {
            if (data?.isShowOnFooma && !data?.isShowOnPwa) {
              window.open('https://fooma.onelink.me/LFAt/PwatoFooma' + paramsDownload, '_blank')
            } else {
              actionToAddMenu()
            }
          }
        }}
        className='relative flex-none w-[136px] h-auto bg-white-5
        rounded-3xl overflow-hidden'
      >
        {/* Out of stock wrapper */}
        {!data.has_stock && (
          <div
            className='w-full h-full absolute bg-red-100 grid place-items-center'
            style={{ background: 'rgba(6, 13, 44, 0.7)' }}
          />
        )}

        <div className='absolute top-0 right-0 z-10 w-10 aspect-square bg-black-20 rounded-bl-3xl'></div>
        <div className='relative w-full aspect-square'>
          {data?.img_url && (
            <Image
              className='object-cover'
              layout='fill'
              src={data?.img_url}
              alt=''
              onError={(e: any) => (e.target.style.display = 'none')}
            />
          )}
          {/* Out of stock label */}
          {!data.has_stock && (
            <div className='absolute z-[8] p-1 bg-black-50 rounded-lg top-[50%] left-[50%] translate-x-[-50%] w-[90px]'>
              <COMPONENT.TextM variant='white/80' type='medium'>
                Out of stock
              </COMPONENT.TextM>
            </div>
          )}
        </div>

        <div className='w-full h-24 p-2 border-b border-white-5'>
          {data?.isBestSeller && <Image src={SVG.BestSeller} alt='' width={68} height={14} />}
          <COMPONENT.TextM variant='white/100' type='medium'>
            {data?.isShowOnFooma && !data?.isShowOnPwa
              ? data?.productName?.length > 15
                ? data?.productName?.slice(0, 15) + '...'
                : data?.productName
              : data?.productName?.length > 25
              ? data?.productName?.slice(0, 25) + '...'
              : data?.productName}
          </COMPONENT.TextM>
          {data?.basePrice && data?.price && data?.basePrice > data?.price && (
            <COMPONENT.TextXS variant='white/50' type='regular' strikethrough>
              {`Rp ${CoreUtilsNumbro.default.formatCurrency(data?.basePrice?.toString() || '0')}`}
            </COMPONENT.TextXS>
          )}
          <COMPONENT.TextS variant='white/100' type='bold'>
            {`Rp ${CoreUtilsNumbro.default.formatCurrency(data?.price?.toString() || '0')}`}
          </COMPONENT.TextS>
          {data?.isShowOnFooma && !data?.isShowOnPwa && (
            <div className='flex items-center mb-2'>
              <COMPONENT.TextS variant='dandelion/500' type='regular'>
                Save more using FoomaApp
              </COMPONENT.TextS>
            </div>
          )}
        </div>

        {data?.isShowOnFooma && !data?.isShowOnPwa ? (
          <div className='w-full flex flex-wrap p-2 justify-center'>
            <div className='w-full'>
              <COMPONENT.Button variant='sp-orange' size='s' label='Open Fooma' />
            </div>
          </div>
        ) : (
          <div className='w-full flex flex-wrap gap-1 p-2'>
            {data?.cashback && <COMPONENT.RibbonCashback />}
            {data?.hasDineInVoucher && <COMPONENT.RibbonPromo />}
            {data?.basePrice && data?.price && data?.basePrice > data?.price && (
              <COMPONENT.RibbonDiscount label={Math.ceil(((data?.basePrice - data?.price) / data?.basePrice) * 100)} />
            )}
          </div>
        )}
      </div>
    )
  }, [
    data.has_stock,
    data?.img_url,
    data?.isBestSeller,
    data?.productName,
    data?.basePrice,
    data?.price,
    data?.isShowOnFooma,
    data?.isShowOnPwa,
    data?.cashback,
    data?.hasDineInVoucher,
    actionToAddMenu
  ])

  return renderMain
}

export default Component
