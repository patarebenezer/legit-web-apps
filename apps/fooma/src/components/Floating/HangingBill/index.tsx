import Image from 'next/image'
import { CoreUtilsNumbro } from '@fooma/utils'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'

const Component: React.FC<TYPE.IProps> = ({ actionOrderNow, data }) => {
  if (!data) return null

  return (
    <div className='w-full max-w-md px-5 mt-6'>
      <div
        className='w-full flex justify-between items-center rounded-2xl bg-white-12 border-2 border-white-20 px-3 py-2'
        style={{
          boxShadow: '0px 4px 4px rgba(0, 0, 0, 0.25)'
        }}
      >
        <div className='grid grid-cols-1 gap-0.5'>
          <COMPONENT.TextM variant='white/80' type='bold'>
            {`Rp ${CoreUtilsNumbro.default.formatCurrency(data?.priceTotal?.toString() || '0')}`}
          </COMPONENT.TextM>
          <div
            role='button'
            onClick={() => {
              actionOrderNow()
            }}
            className='flex items-center'
          >
            <div>
              <COMPONENT.TextS variant='white/50' type='regular'>
                {data?.itemTotal} {'Item(s) has ordered'}
              </COMPONENT.TextS>
            </div>
            <div>
              <Image className='mt-0.5' src={SVG.ChevronRight} alt='' width={16} height={16} />
            </div>
          </div>
        </div>
        <div
          role='button'
          onClick={() => {
            actionOrderNow()
          }}
        >
          <COMPONENT.Button
            variant='sp-purple'
            label='Check Bill'
            size='order'
            righticon={<Image src={SVG.ChevronRight} alt='' width={24} height={24} />}
          />
        </div>
      </div>
    </div>
  )
}

export default Component
