import classNames from 'classnames'
import Image, { StaticImageData } from 'next/image'
import { useMemo } from 'react'

type TComponent = {
  handleOnClick: () => void
  iconLeft?: StaticImageData
  iconRight?: StaticImageData
  label: string
  size: 'xl'
  type?: 'outline'
  variant?: 'primary'
}

const Component: React.FC<TComponent> = ({ handleOnClick, iconLeft, iconRight, label, size, type, variant }) => {
  const RenderMain = useMemo(() => {
    return (
      <button
        onClick={handleOnClick}
        className={classNames(
          'w-full flex items-center px-6 py-2.5 rounded-full',
          type === 'outline' && 'border',
          type === 'outline' ? { 'border-white': !variant } : { 'bg-red-700': variant === 'primary' },
          iconLeft || iconRight ? 'justify-between' : 'justify-center'
        )}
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
          className={classNames('text-white font-700', {
            'text-xl': size == 'xl'
          })}
        >
          {label}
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
  }, [handleOnClick, iconLeft, iconRight, label, size, type, variant])

  return RenderMain
}

export default Component
