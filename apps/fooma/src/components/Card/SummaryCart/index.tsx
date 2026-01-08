import Image from 'next/image'
import { useMemo } from 'react'
import { CoreUtilsNumbro } from '@fooma/utils'
import * as COMPONENT from '@components/index'
import * as TYPE from './type'

const Component: React.FC<TYPE.IProps> = ({ data, priceData }) => {
  const renderMain = useMemo(() => {
    return (
      <div className='px-5 mt-3'>
        <div className='bg-white-5 rounded-2xl'>
          <div className='flex justify-between items-center p-5 border-dashed border-white-12'>
            <div className='flex items-center gap-4'>
              <div className='relative flex-none w-12 aspect-square rounded-full bg-white-12 overflow-hidden'>
                {data?.brandLogo && (
                  <Image
                    layout='fill'
                    src={data?.brandLogo}
                    alt=''
                    onError={(e: any) => (e.target.style.visibility = 'hidden')}
                  />
                )}
              </div>
              <div>
                <COMPONENT.TextLL variant='white/100' type='bold'>
                  {`Rp ${CoreUtilsNumbro.default.formatCurrency(priceData?.totalOrder?.toString() || '0')}`}
                </COMPONENT.TextLL>
                <COMPONENT.TextS variant='white/50' type='regular'>
                  {data?.outletName}
                </COMPONENT.TextS>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }, [data?.brandLogo, data?.outletName, priceData?.totalOrder])

  return renderMain
}

export default Component
