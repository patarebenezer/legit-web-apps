import clsx from 'classnames'
import Image from 'next/image'
import { Typography } from '@mui/material'
import { CoreUtilsNumbro } from '@fooma/utils'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'
import { useRouter } from 'next/router'

const Component: React.FC<TYPE.IProps> = ({ actionToAddMenu, data }) => {
  const router = useRouter()
  const slug = router.query.slug! ?? ''
  const paramsDownload = `?url=/${slug[0]}/${slug[1]}/${slug[2]}`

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
      className='w-full h-auto relative border-b-2 border-white-5 pb-4'
    >
      <div className='flex gap-3 mb-2'>
        <div className='w-full'>
          <div className='w-full h-6 flex justify-between items-center'>
            {
              <div className={clsx('text-[10px] text-[#FD6D12] font-bold', !data?.isBestSeller && 'invisible')}>
                BEST SELLER
              </div>
            }
            {data?.dineInVoucher && <Image src={SVG.IconDiscount} alt='' width={16} height={16} />}
          </div>

          <div>
            <Typography
              sx={{
                display: '-webkit-box',
                overflow: 'hidden',
                WebkitBoxOrient: 'vertical',
                WebkitLineClamp: 1
              }}
            >
              <COMPONENT.TextL variant='white/100' type='bold'>
                {data?.productName}
              </COMPONENT.TextL>
            </Typography>
          </div>

          <div className='mb-2'>
            <Typography
              sx={{
                display: '-webkit-box',
                overflow: 'hidden',
                WebkitBoxOrient: 'vertical',
                WebkitLineClamp: 2
              }}
            >
              <COMPONENT.TextS variant='white/50' type='regular'>
                {data?.detail}
              </COMPONENT.TextS>
            </Typography>
          </div>

          <div className='flex items-center gap-1'>
            <COMPONENT.TextS variant='white/100' type='bold'>
              {`Rp ${CoreUtilsNumbro.default.formatCurrency(data?.price?.toString() || '0')}`}
            </COMPONENT.TextS>
            {data?.basePrice && data?.price && data?.basePrice > data?.price && (
              <COMPONENT.TextXS variant='white/50' type='regular' strikethrough>
                {`Rp ${CoreUtilsNumbro.default.formatCurrency(data?.basePrice?.toString() || '0')}`}
              </COMPONENT.TextXS>
            )}
          </div>
          {data?.isShowOnFooma && !data?.isShowOnPwa && (
            <div className='flex items-center gap-1 mt-2'>
              <COMPONENT.TextS variant='dandelion/500' type='regular'>
                Save more using FoomaApp
              </COMPONENT.TextS>
            </div>
          )}
        </div>

        <div className='relative flex-none w-[88px] h-[88px]'>
          {data?.img_url && (
            <>
              <Image
                className='object-cover rounded-xl'
                layout='fill'
                src={data?.img_url}
                alt=''
                onError={(e: any) => (e.target.style.display = 'none')}
              />
              {data?.basePrice && data?.price && data?.basePrice > data?.price && (
                <>
                  <div className='absolute w-[66px] h-[20px] flex justify-center items-center top-0 -right-[5px] bg-[#FE1B6D] rounded-l-full rounded-tr-full'>
                    <COMPONENT.TextXS variant='white/100' type='bold'>
                      {Math.ceil(((data?.basePrice - data?.price) / data?.basePrice) * 100) + '% off'}
                    </COMPONENT.TextXS>
                  </div>
                  <div
                    className='absolute top-[20px] -right-[5px] w-[5px] h-[5px] bg-[#C8085B] rotate-180'
                    style={{
                      background:
                        'linear-gradient(to bottom right, transparent 0%, transparent 50%, #C8085B 50%, #C8085B 100%)'
                    }}
                  />
                </>
              )}
            </>
          )}
        </div>
      </div>
      {data?.isShowOnFooma && !data?.isShowOnPwa ? (
        <div className='flex justify-end'>
          <div className='w-full max-w-[108px]'>
            <COMPONENT.Button variant='sp-orange' size='s' label='Open Fooma' />
          </div>
        </div>
      ) : (
        <div className='flex justify-end'>
          <div className='w-full max-w-[88px]'>
            <COMPONENT.Button variant='outline' size='s' label='Order' />
          </div>
        </div>
      )}

      {!data?.has_stock && (
        <div className='absolute inset-0 bg-scaffold-70 flex items-end py-5'>
          <div className='text-sm text-[#FF2C50] font-medium'>Out of stock</div>
        </div>
      )}
    </div>
  )
}

export default Component
