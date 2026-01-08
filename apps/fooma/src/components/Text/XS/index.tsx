import clsx from 'classnames'
import * as COMPONENT from '@components/index'
import * as TYPE from '@components/Text/type'

const Component: React.FC<TYPE.IProps> = props => {
  return (
    <COMPONENT.Text
      type={props.type}
      variant={props.variant}
      strikethrough={props?.strikethrough}
      className={clsx('text-[10px] leading-4', props.className)}
    >
      {props.children}
    </COMPONENT.Text>
  )
}

export default Component
