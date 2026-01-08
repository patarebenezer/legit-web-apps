import clsx from 'classnames'
import { useMemo } from 'react'
import * as COMPONENT from '@components/index'
import * as TYPE from '@components/Ribbon/type'

const Component: React.FC<TYPE.IProps> = props => {
  const renderMain = useMemo(() => {
    return (
      <div
        className={clsx(
          'w-max h-max rounded-xl px-2 py-0.5',
          //   Color
          {
            'bg-electric-violet-400/10': props.variant === 'electric-violet/400',
            'bg-radical-red-400/10': props.variant === 'radical-red/400',
            'bg-scl-green-100/10': props.variant === 'scl-green/100'
          }
        )}
      >
        <COMPONENT.TextS variant={props.variant} type='medium'>
          {props?.label}
        </COMPONENT.TextS>
      </div>
    )
  }, [props?.label, props.variant])

  return renderMain
}

export default Component
