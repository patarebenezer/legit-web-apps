import { useMemo } from 'react'
import * as COMPONENT from '@components/index'
import * as TYPE from './type'

const Component: React.FC<TYPE.IProps> = props => {
  const renderMain = useMemo(() => {
    return <COMPONENT.Ribbon variant='radical-red/400' label={props?.label + '% off'} />
  }, [props?.label])

  return renderMain
}

export default Component
