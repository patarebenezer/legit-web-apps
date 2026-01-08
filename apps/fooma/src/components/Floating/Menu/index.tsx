import clsx from 'classnames'
import Image from 'next/image'
import { useMemo } from 'react'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'

const Component: React.FC<TYPE.IProps> = ({ actionCancel, isHaveBill, loadingCancel = false }) => {
  const renderMain = useMemo(() => {
    return (
      <div className={clsx('flex px-5', isHaveBill ? 'justify-center' : 'justify-center')}>
        {/* <div
          role='button'
          onClick={() => {
            actionOpen()
          }}
          className='w-max'
        >
          <COMPONENT.Button
            variant='primary'
            size='order'
            label='Menu'
            lefticon={<Image src={SVG.MenuIcon} alt='' width={20} height={20} />}
          />
        </div> */}
        {isHaveBill && (
          <div
            role='button'
            onClick={() => {
              actionCancel()
            }}
            className='w-max'
          >
            <COMPONENT.Button
              disabled={loadingCancel}
              loading={loadingCancel}
              variant='cancel'
              size='s'
              label='Cancel this order, go to bill'
              righticon={<Image src={SVG.ChevronRightCancel} alt='' width={20} height={20} />}
            />
          </div>
        )}
      </div>
    )
  }, [actionCancel, isHaveBill, loadingCancel])

  return renderMain
}

export default Component
