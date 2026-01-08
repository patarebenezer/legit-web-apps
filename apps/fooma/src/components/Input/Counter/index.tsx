import Image from 'next/image'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'

const Component: React.FC<TYPE.IProps> = ({ actionDecrease, actionIncrease, total }) => {
  return (
    <div className='flex-none flex gap-3'>
      <div
        role='button'
        onClick={() => {
          if (total > 0) actionDecrease()
        }}
        className='flex-none w-8 aspect-square grid place-content-center rounded-full bg-white-12'
      >
        <Image src={SVG.MinusIcon} alt='' width={24} height={24} />
      </div>
      <div className='flex-none'>
        <COMPONENT.TextLL variant='white/100' type='bold'>
          {total}
        </COMPONENT.TextLL>
      </div>
      <div
        role='button'
        onClick={() => {
          actionIncrease()
        }}
        className='flex-none w-8 aspect-square grid place-content-center rounded-full bg-scl-green-100'
      >
        <Image src={SVG.PlusIcon} alt='' width={24} height={24} />
      </div>
    </div>
  )
}

export default Component
