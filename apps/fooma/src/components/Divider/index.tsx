import cx from 'classnames'
import { useMemo } from 'react'
interface IProps {
  className?: string
}

const Component: React.FC<IProps> = props => {
  const RenderMain = useMemo(() => {
    return (
      <div className={cx('py-4', props.className)}>
        <div className='w-full h-[1px] bg-fooma-grey' />
      </div>
    )
  }, [props.className])
  return RenderMain
}

export default Component
