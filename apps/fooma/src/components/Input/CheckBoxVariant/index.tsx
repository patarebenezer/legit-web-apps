import Image from 'next/image'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'
import { useMemo } from 'react'

const Component: React.FC<TYPE.IProps> = ({ actionSelectVariant, label, isSelected, price, stock }) => {
  const renderMain = useMemo(() => {
    return (
      <div
        role='button'
        onClick={() => {
          if (stock) {
            actionSelectVariant()
          }
        }}
        className='flex justify-between items-center py-4 gap-4'
      >
        <div>
          <COMPONENT.TextL variant='white/80' type='medium'>
            {label}
          </COMPONENT.TextL>
        </div>
        <div className='flex-none flex items-center gap-2'>
          <div>
            <COMPONENT.TextS variant='white/80' type='medium'>
              {stock ? (
                <COMPONENT.TextS variant='white/80' type='medium'>
                  {price ? '+' + price : 'Free'}
                </COMPONENT.TextS>
              ) : (
                <COMPONENT.RibbonOutOfStock />
              )}
            </COMPONENT.TextS>
          </div>
          <div className='relative w-8 h-8'>
            <Image
              layout='fill'
              src={stock ? (isSelected ? SVG.ActiveCheckBox : SVG.DeactiveCheckBox) : SVG.DeactiveCheckBox}
              alt=''
            />
          </div>
        </div>
      </div>
    )
  }, [actionSelectVariant, isSelected, label, price, stock])

  return renderMain
}

export default Component
