import Image from 'next/image'
import { CoreUtilsNumbro } from '@fooma/utils'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'

const Component: React.FC<TYPE.IProps> = ({ data }) => {
  return (
    <div className='px-5 mt-4'>
      <div className='bg-white-5 rounded-2xl'>
        <div className='grid grid-cols-1 gap-2 p-5'>
          <div className='flex justify-between'>
            <COMPONENT.TextS variant='white/50' type='regular'>
              Subtotal
            </COMPONENT.TextS>
            <COMPONENT.TextS variant='white/100' type='bold'>
              {`Rp ${CoreUtilsNumbro.default.formatCurrency(data?.subtotal?.toString() || '0')}`}
            </COMPONENT.TextS>
          </div>
          <div className='flex justify-between'>
            <COMPONENT.TextS variant='white/50' type='regular'>
              Service and other fees
            </COMPONENT.TextS>
            <COMPONENT.TextS variant='white/100' type='bold'>
              {`Rp ${CoreUtilsNumbro.default.formatCurrency(data?.serviceOtherFees?.toString() || '0')}`}
            </COMPONENT.TextS>
          </div>
          <div className='flex justify-between'>
            <COMPONENT.TextS variant='white/50' type='regular'>
              Tax
            </COMPONENT.TextS>
            <COMPONENT.TextS variant='white/100' type='bold'>
              {`Rp ${CoreUtilsNumbro.default.formatCurrency(data?.tax?.toString() || '0')}`}
            </COMPONENT.TextS>
          </div>
          <div className='flex justify-between'>
            <COMPONENT.TextS variant='white/50' type='regular'>
              Promo
            </COMPONENT.TextS>
            <COMPONENT.TextS variant='radical-red/600' type='bold'>
              -{`Rp ${CoreUtilsNumbro.default.formatCurrency(data?.promo?.toString() || '0')}`}
            </COMPONENT.TextS>
          </div>
        </div>
        <div className='w-full h-[1px] relative'>
          <Image className='object-cover' layout='fill' src={SVG.DividerDash} alt='' />
        </div>
        <div className='p-5'>
          <div className='flex justify-between'>
            <COMPONENT.TextL variant='white/50' type='regular'>
              Total order
            </COMPONENT.TextL>
            <COMPONENT.TextL variant='white/100' type='bold'>
              {`Rp ${CoreUtilsNumbro.default.formatCurrency(data?.totalOrder?.toString() || '0')}`}
            </COMPONENT.TextL>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Component
