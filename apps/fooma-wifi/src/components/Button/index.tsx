import classNames from 'classnames'
import Image, { StaticImageData } from 'next/image'
import { useMemo, useCallback } from 'react'
import * as COMPONENT from '@/components/index'

type TComponent = {
  handleOnClick: () => void
  iconLeft?: StaticImageData
  iconRight?: StaticImageData
  label: string
  size: 'xl' | 'sm'
  disabled?: boolean
  loading?: boolean
  type?: 'outline'
  variant?: 'primary' | 'sp-purple' | 'ghost'
}

const Component: React.FC<TComponent> = ({
  handleOnClick,
  iconLeft,
  iconRight,
  label,
  size,
  type,
  variant,
  disabled = false,
  loading = false
}) => {
  const renderLabel = useCallback(() => {
    return loading ? (
      <div className='inline-flex space-x-1'>
        <COMPONENT.Spinner /> <span>{label}</span>
      </div>
    ) : (
      label
    )
  }, [loading, label])

  const RenderMain = useMemo(() => {
    return (
      <button
        onClick={handleOnClick}
        className={classNames(
          {
            'w-full flex items-center px-6 py-2.5 rounded-full': size === 'xl',
            'w-full flex items-center px-3 py-2 rounded-full': size === 'sm'
          },
          type === 'outline' && 'border',
          disabled && 'border border-gray-600',
          type === 'outline'
            ? {
                'border-white-100': !variant
              }
            : {
                'bg-red-700': variant === 'primary'
              },
          iconLeft || iconRight ? 'justify-between' : 'justify-center',
          {
            'bg-transparent hover:bg-white-5 ': variant === 'sp-purple' && disabled,
            'bg-gradient-to-r from-[#3F4AA1]/100  to-[#883C97]/100': variant === 'sp-purple' && !disabled
          }
        )}
        disabled={disabled || loading}
        type='submit'
      >
        {(iconLeft || iconRight) && (
          <Image
            className={classNames(iconLeft ? 'visible' : 'invisible')}
            src={iconLeft || iconRight || ''}
            alt=''
            width={24}
            height={24}
          />
        )}

        <p
          className={classNames(
            'text-white-100 font-700',
            {
              'text-xl': size == 'xl',
              'text-sm': size == 'sm'
            },
            {
              'text-gray-600': disabled
            }
          )}
        >
          {renderLabel()}
        </p>

        {(iconLeft || iconRight) && (
          <Image
            className={classNames(iconRight ? 'visible' : 'invisible')}
            src={iconRight || iconLeft || ''}
            alt=''
            width={24}
            height={24}
          />
        )}
      </button>
    )
  }, [disabled, handleOnClick, iconLeft, iconRight, loading, renderLabel, size, type, variant])

  return RenderMain
}

export default Component
