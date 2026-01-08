import cx from 'classnames'

interface ICardContainer extends React.HTMLProps<HTMLDivElement> {
  children: React.ReactNode
}

const CardContainer: React.FC<ICardContainer> = ({ children, className, ...rest }) => {
  return (
    <div className={cx('bg-white-5 rounded-2xl', className)} {...rest}>
      {children}
    </div>
  )
}

export default CardContainer
