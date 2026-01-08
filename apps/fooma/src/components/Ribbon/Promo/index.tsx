import { useMemo } from 'react'
import * as COMPONENT from '@components/index'
import * as TYPE from './type'

const Component: React.FC<TYPE.IProps> = () => {
  const renderMain = useMemo(() => {
    return <COMPONENT.Ribbon variant='electric-violet/400' label='Promo' />
  }, [])

  return renderMain
}

export default Component
