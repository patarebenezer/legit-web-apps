import Image from 'next/image'
import { CoreUtilsNumbro } from '@fooma/utils'
import * as COMPONENT from '@components/index'
import * as SVG from '@configs/Svgs'
import * as TYPE from './type'
import { useMemo } from 'react'

const Component: React.FC<TYPE.IProps> = ({
  actionAddToCart,
  actionDecrease,
  actionIncrease,
  basePrice,
  isValidated,
  price,
  qty,
  loading = false
}) => {
  const renderMain = useMemo(() => {
    return (
      <div className='fixed bottom-0 z-50 w-full max-w-md rounded-t-3xl overflow-hidden bg-white-5 backdrop-blur-md'>
        <div className='w-full flex justify-between items-center px-5 py-3 border-b border-white-12'>
          <div>
            <COMPONENT.TextL variant='white/100' type='black'>
              {`Rp ${CoreUtilsNumbro.default.formatCurrency(price?.toString() || '0')}`}
            </COMPONENT.TextL>
            {basePrice && price && basePrice > price && (
              <div className='flex gap-1 items-center'>
                <COMPONENT.TextXS variant='white/50' type='regular' strikethrough>
                  {`Rp ${CoreUtilsNumbro.default.formatCurrency(basePrice?.toString() || '0')}`}
                </COMPONENT.TextXS>
                <COMPONENT.TextXS variant='radical-red/400' type='regular'>
                  {Math.ceil(((basePrice - price) / basePrice) * 100)}% Disc.
                </COMPONENT.TextXS>
              </div>
            )}
          </div>
          <div
            role='button'
            onClick={() => {
              if (loading) return
              actionAddToCart()
            }}
          >
            <COMPONENT.Button
              variant='primary'
              size='sm'
              label='Add to cart'
              lefticon={<Image src={SVG.AddToCart} alt='' width={20} height={20} />}
              disabled={!isValidated || loading}
              loading={loading}
            />
          </div>
        </div>
        <div className='flex justify-between items-center px-5 py-4'>
          <div>
            <COMPONENT.TextL variant='white/80' type='medium'>
              Item quantity
            </COMPONENT.TextL>
          </div>
          <COMPONENT.InputCounter total={qty} actionDecrease={actionDecrease} actionIncrease={actionIncrease} />
        </div>
      </div>
    )
  }, [actionAddToCart, actionDecrease, actionIncrease, basePrice, isValidated, price, qty, loading])

  return renderMain
}

export default Component
