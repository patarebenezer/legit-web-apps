import clsx from 'classnames'
import { useMemo } from 'react'
import * as TYPE from '@components/Text/type'

const Component: React.FC<TYPE.IProps> = props => {
  const renderMain = useMemo(() => {
    return (
      <div
        className={clsx(
          // Color
          {
            'text-white-100': props.variant === 'white/100',
            'text-white-80': props.variant === 'white/80',
            'text-white-50': props.variant === 'white/50',
            'text-white-30': props.variant === 'white/30',
            'text-electric-violet-400': props.variant === 'electric-violet/400',
            'text-radical-red-400': props.variant === 'radical-red/400',
            'text-radical-red-600': props.variant === 'radical-red/600',
            'text-dandelion-400': props.variant === 'dandelion/400',
            'text-dandelion-500': props.variant === 'dandelion/500',
            'text-scl-green-100': props.variant === 'scl-green/100',
            'text-[#FFDD62]': props.variant === 'cancel'
          },
          // Weight
          {
            'font-black': props.type === 'black',
            'font-bold': props.type === 'bold',
            'font-medium': props.type === 'medium',
            'font-normal': props.type === 'regular'
          },
          props?.strikethrough && 'line-through decoration-inherit',
          props.className
        )}
      >
        {props.children}
      </div>
    )
  }, [props.children, props.className, props?.strikethrough, props.type, props.variant])

  return renderMain
}

export default Component
