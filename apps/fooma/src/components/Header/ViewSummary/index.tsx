import Image from 'next/image'
import { useRouter } from 'next/router'
import { useMemo } from 'react'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'

const Component: React.FC<TYPE.IProps> = ({ actionAddMore }) => {
  const router = useRouter()

  const renderMain = useMemo(() => {
    return (
      <div className='sticky z-50 top-0 flex justify-between items-center px-5 py-3 bg-scaffold-100'>
        <div className='flex items-center gap-6'>
          <div
            role='button'
            onClick={() => {
              router.back()
            }}
            className='flex-none w-6 h-6 rotate-180'
          >
            <Image src={SVG.ChevronRight} alt='' width={24} height={24} />
          </div>
          <div>
            <div>
              <COMPONENT.TextL variant='white/100' type='bold'>
                Cart Detail
              </COMPONENT.TextL>
              <COMPONENT.TextM variant='white/50' type='regular'>
                Dine in
              </COMPONENT.TextM>
            </div>
          </div>
        </div>
        <div
          role='button'
          onClick={() => {
            actionAddMore()
          }}
          className='w-max'
        >
          <COMPONENT.Button
            variant='outline'
            size='sm'
            label='Add More'
            lefticon={<Image src={SVG.PlusIcon} alt='' width={20} height={20} />}
          />
        </div>
      </div>
    )
  }, [actionAddMore, router])

  return renderMain
}

export default Component
