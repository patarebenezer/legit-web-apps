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
      <div className='px-6 mt-8'>
        <div
          role='button'
          onClick={() => {
            if (data?.has_stock) {
              if (data?.isShowOnFooma && !data?.isShowOnPwa) {
                window.open('https://fooma.onelink.me/LFAt/PwatoFooma' + paramsDownload, '_blank')
              } else {
                actionToAddMenu({ productId: data?.productId })
              }
            }
          }}
          className='bg-white-5 rounded-3xl'
        >
          <div className='relative w-full h-52 rounded-3xl object-contain overflow-hidden'>
            {data?.img_url && (
              <Image
                className='object-cover'
                layout='fill'
                src={data?.img_url}
                alt=''
                onError={(e: any) => (e.target.style.display = 'none')}
              />
            )}
          </div>
          <div className='px-5 pb-5 pt-4'>
            <div className='mb-3'>
              {data?.isBestSeller && <Image src={SVG.BestSeller} alt='' width={76} height={16} />}
              <COMPONENT.TextLL variant='white/100' type='bold' className='mb-3'>
                {data?.productName}
              </COMPONENT.TextLL>
              <div className='flex justify-between'>
                <div className='flex items-center'>
                  <div>
                    {data?.basePrice && data?.price && data?.basePrice > data?.price && (
                      <COMPONENT.TextXS variant='white/50' type='regular' strikethrough>
                        {`Rp ${CoreUtilsNumbro.default.formatCurrency(data?.basePrice?.toString() || '0')}`}
                      </COMPONENT.TextXS>
                    )}
                    <COMPONENT.TextM variant='white/100' type='medium'>
                      {`Rp ${CoreUtilsNumbro.default.formatCurrency(data?.price?.toString() || '0')}`}
                    </COMPONENT.TextM>
                    {data?.isShowOnFooma && !data?.isShowOnPwa && (
                      <div className='flex items-center gap-1 mt-2'>
                        <COMPONENT.TextM variant='dandelion/500' type='regular'>
                          Save more using FoomaApp
                        </COMPONENT.TextM>
                      </div>
                    )}
                  </div>
                </div>
                {data?.isShowOnFooma && !data?.isShowOnPwa ? (
                  <div>
                    <COMPONENT.Button
                      variant='sp-orange'
                      size='order'
                      label='Open Fooma'
                      righticon={<Image src={SVG.ChevronRight} alt='' width={20} height={20} />}
                    />
                  </div>
                ) : (
                  <div>
                    <COMPONENT.Button
                      variant='primary'
                      size='order'
                      label='Order'
                      righticon={<Image src={SVG.ChevronRight} alt='' width={20} height={20} />}
                    />
                  </div>
                )}
              </div>
            </div>
            <div className='flex flex-wrap gap-1 border-t border-white-5 pt-3'>
              {data?.cashback && <COMPONENT.RibbonCashback />}
              {data?.dineInVoucher && <COMPONENT.RibbonPromo />}
              {data?.basePrice && data?.price && data?.basePrice > data?.price && (
                <COMPONENT.RibbonDiscount
                  label={Math.ceil(((data?.basePrice - data?.price) / data?.basePrice) * 100)}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }, [
    actionToAddMenu,
    data?.basePrice,
    data?.cashback,
    data?.dineInVoucher,
    data?.has_stock,
    data?.img_url,
    data?.isBestSeller,
    data?.isShowOnFooma,
    data?.isShowOnPwa,
    data?.price,
    data?.productId,
    data?.productName
  ])

  return renderMain
}

export default Component
