import cx from 'classnames'

type Iprops = {
  children: React.ReactNode
  className?: string
}

function BaseContainer({ className = '', children }: Iprops) {
  return <div className={cx('bg-white-5 rounded-2xl items-center justify-center ', className)}>{children}</div>
}

export default BaseContainer
