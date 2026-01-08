import clsx from 'classnames'
import Image from 'next/image'
import { CoreUtilsNumbro } from '@fooma/utils'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'
import { useMemo } from 'react'

const Component: React.FC<TYPE.IProps> = ({ actionSelectVariant, label, price, stock, variantQty }) => {
  const renderMain = useMemo(() => {
    return (
      <div className='flex justify-between items-center gap-4 py-4'>
        <div>
          <COMPONENT.TextL variant='white/100' type='medium'>
            {label}
          </COMPONENT.TextL>
          <COMPONENT.TextM variant={variantQty ? 'white/80' : 'white/30'} type='medium'>
            {price
              ? variantQty
                ? `${variantQty}x ${CoreUtilsNumbro.default.formatCurrency(
                    price.toString()
                  )} = ${CoreUtilsNumbro.default.formatCurrency((price * variantQty).toString())}`
                : `+${price}`
              : 'Free'}
          </COMPONENT.TextM>
        </div>
        {stock ? (
          <div className='flex-none flex items-center gap-2'>
            <div
              role='button'
              onClick={() => {
                if (variantQty && stock) {
                  actionSelectVariant(variantQty - 1)
                }
              }}
              className='flex-none w-8 h-6 bg-white-12 rounded-[20px] grid place-content-center'
            >
              <Image src={SVG.MinusIcon} alt='' width={24} height={24} />
            </div>
            <div className='flex w-8 h-full justify-center'>
              <COMPONENT.TextLL variant='white/100' type='bold'>
                {variantQty}
              </COMPONENT.TextLL>
            </div>
            <div
              role='button'
              onClick={() => {
                if (stock) {
                  actionSelectVariant(variantQty + 1)
                }
              }}
              className={clsx(
                'flex-none w-8 h-6 rounded-[20px] grid place-content-center',
                variantQty ? 'bg-scl-green-100' : 'bg-white-12'
              )}
            >
              <Image src={SVG.PlusIcon} alt='' width={24} height={24} />
            </div>
          </div>
        ) : (
          <COMPONENT.RibbonOutOfStock />
        )}
      </div>
    )
  }, [actionSelectVariant, label, price, stock, variantQty])

  return renderMain
}

export default Component
