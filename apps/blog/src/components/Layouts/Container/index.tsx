import cx from 'classnames'

type Iprops = {
  children: React.ReactNode
  className?: string
}

function Container({ className = '', children }: Iprops) {
  return <div className={cx('container mx-auto max-w-screen-lg px-6', className)}>{children}</div>
}

export default Container
