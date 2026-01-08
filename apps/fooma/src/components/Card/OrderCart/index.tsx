import Image from 'next/image'
import { CoreUtilsNumbro } from '@fooma/utils'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'
import { useMemo } from 'react'

const Component: React.FC<TYPE.IProps> = ({ actionDecrease, actionIncrease, actionUpdate, data }) => {
  const renderMain = useMemo(() => {
    return (
      <div className='py-4'>
        <div className='mb-4'>
          <div className='flex justify-between gap-2'>
            <div className='flex gap-3 items-center'>
              <div className='flex-none w-16 aspect-square rounded-xl overflow-hidden relative'>
                {data?.productImgUrl && (
                  <Image
                    layout='fill'
                    src={data?.productImgUrl}
                    alt=''
                    onError={(e: any) => (e.target.style.display = 'none')}
                  />
                )}
              </div>
              <div>
                <COMPONENT.TextM variant='white/100' type='bold'>
                  {data?.productName}
                </COMPONENT.TextM>
                {data?.choosenVariants?.map((_variant: any, _idx: number) => (
                  <COMPONENT.TextS key={_idx} variant='white/50' type='regular'>
                    {_variant?.variantName}
                  </COMPONENT.TextS>
                ))}
                {data?.note && (
                  <COMPONENT.TextS variant='white/50' type='regular'>
                    Notes: {data?.note}
                  </COMPONENT.TextS>
                )}
              </div>
            </div>
            <div
              role='button'
              onClick={() => {
                actionUpdate()
              }}
              className='flex-none w-5 aspect-square'
            >
              <Image src={SVG.WriteIcon} alt='' width={20} height={20} />
            </div>
          </div>
        </div>
        <div className='flex justify-between items-center'>
          <div>
            {data?.originalPriceItem > data?.productOutletPrice && (
              <COMPONENT.TextXS variant='white/50' type='regular' strikethrough>
                {`Rp ${CoreUtilsNumbro.default.formatCurrency(data?.originalPriceItem?.toString() || '0')}`}
              </COMPONENT.TextXS>
            )}
            <COMPONENT.TextL variant='white/100' type='medium'>
              {`Rp ${CoreUtilsNumbro.default.formatCurrency(data?.productOutletPrice?.toString() || '0')}`}
            </COMPONENT.TextL>
          </div>
          <COMPONENT.InputCounter total={data?.qty} actionDecrease={actionDecrease} actionIncrease={actionIncrease} />
        </div>
      </div>
    )
  }, [
    data?.productImgUrl,
    data?.productName,
    data?.choosenVariants,
    data?.note,
    data?.originalPriceItem,
    data?.productOutletPrice,
    data?.qty,
    actionDecrease,
    actionIncrease,
    actionUpdate
  ])

  return renderMain
}

export default Component
