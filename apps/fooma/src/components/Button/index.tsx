import clsx from 'classnames'
import * as COMPONENT from '@components/index'
import * as TYPE from './type'

const Component: React.FC<TYPE.IProps> = props => {
  const { loading = false } = props
  const renderLabel = () => {
    return loading ? (
      <div className='inline-flex space-x-1'>
        <COMPONENT.Spinner /> <span>{props.label}</span>
      </div>
    ) : (
      props.label
    )
  }

  return (
    <button
      className={clsx(
        'flex items-center gap-2 rounded-3xl normal-case',
        // Layout
        props?.lefticon || props?.righticon ? 'justify-between' : 'justify-center',
        // Size
        {
          'w-full px-6 py-3': props.size === 'base',
          'w-full px-4 py-2': props.size === 'sm',
          'w-full px-3 py-1.5': props.size === 's',
          'px-4 py-1.5': props.size === 'xs',
          'px-3 py-1': props.size === 'download',
          'w-full px-3 py-1': props.size === 'order'
        },
        // Default
        {
          'bg-red-monza-alpha-channel-100': props?.variant === 'primary' && !props?.disabled,
          'bg-gradient-to-r from-[#24A6AE]/100 to-[#47CDA3]/100': props?.variant === 'sp-green',
          'bg-gradient-to-r from-[#4824AE]/100 to-[#8247CD]/100': props?.variant === 'sp-purple',
          'bg-[#FF754C]': props?.variant === 'sp-orange-bg',
          'bg-[#ffdd621a]': props?.variant === 'cancel'
        },
        // Border
        {
          'border border-white-100': props?.variant === 'outline',
          'border border-[#F9A307]': props?.variant === 'sp-orange'
        },
        // Disabled
        {
          'bg-white-5 hover:bg-white-5': props.variant === 'primary' && props?.disabled
        },
        // Hover
        {
          'hover:bg-red-monza-tint-shades-800': props.variant === 'primary' && !props?.disabled
        },
        // Pressed
        {
          'active:bg-red-monza-tint-shades-900': props.variant === 'primary' && !props?.disabled
        },
        props.className
      )}
      style={{
        boxShadow:
          props.variant === 'primary' && !props?.disabled
            ? '0px 8px 20px rgba(255, 10, 68, 0.16), 0px 4.52206px 6.63236px rgba(255, 10, 68, 0.123802), 0px 1.87823px 2.75474px rgba(255, 10, 68, 0.095), 0px 0.67932px 0.996336px rgba(255, 10, 68, 0.0661981)'
            : ''
      }}
      disabled={props.disabled || loading}
      {...props}
    >
      {(props?.lefticon || (props?.righticon && props?.iscentered)) && (
        <div
          className={clsx('flex-none aspect-square mt-1', {
            'w-6': props.size === 'base',
            'w-5': props.size === 'sm',
            'w-4': props.size === 's' || props.size === 'order',
            'w-4.5': props.size === 'xs',
            'w-3.5': props.size === 'download'
          })}
        >
          {props?.lefticon && props?.lefticon}
        </div>
      )}
      {props.size === 'base' && (
        <COMPONENT.TextLL
          variant={props?.variant === 'cancel' ? 'cancel' : !props?.disabled ? 'white/100' : 'white/30'}
          type={props?.variant === 'ghost' ? 'medium' : 'bold'}
        >
          {renderLabel()}
        </COMPONENT.TextLL>
      )}
      {props.size === 'sm' && (
        <COMPONENT.TextM
          variant={props?.variant === 'cancel' ? 'cancel' : !props?.disabled ? 'white/100' : 'white/30'}
          type={props?.variant === 'ghost' ? 'medium' : 'bold'}
        >
          {renderLabel()}
        </COMPONENT.TextM>
      )}
      {props.size === 's' && (
        <COMPONENT.TextS
          variant={props?.variant === 'cancel' ? 'cancel' : !props?.disabled ? 'white/100' : 'white/30'}
          type={props?.variant === 'ghost' ? 'medium' : 'bold'}
        >
          {renderLabel()}
        </COMPONENT.TextS>
      )}
      {props.size === 'xs' && (
        <COMPONENT.TextS
          variant={props?.variant === 'cancel' ? 'cancel' : !props?.disabled ? 'white/100' : 'white/30'}
          type={props?.variant === 'ghost' ? 'medium' : 'bold'}
        >
          {renderLabel()}
        </COMPONENT.TextS>
      )}
      {props.size === 'download' && (
        <COMPONENT.TextS
          variant={props?.variant === 'cancel' ? 'cancel' : !props?.disabled ? 'white/100' : 'white/30'}
          type='bold'
        >
          {renderLabel()}
        </COMPONENT.TextS>
      )}
      {props.size === 'order' && (
        <COMPONENT.TextL
          variant={props?.variant === 'cancel' ? 'cancel' : !props?.disabled ? 'white/100' : 'white/30'}
          type='bold'
        >
          {renderLabel()}
        </COMPONENT.TextL>
      )}
      {((props?.lefticon && props?.iscentered) || props?.righticon) && (
        <div
          className={clsx('flex-none aspect-square mt-0.5', {
            'w-6': props.size === 'base',
            'w-5': props.size === 'sm' || props.size === 'order',
            'w-4': props.size === 's',
            'w-4.5': props.size === 'xs',
            'w-3.5': props.size === 'download'
          })}
        >
          {props?.righticon && props?.righticon}
        </div>
      )}
    </button>
  )
}

export default Component
