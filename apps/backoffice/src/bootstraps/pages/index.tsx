/* eslint-disable react-hooks/exhaustive-deps */
import React from 'react'

interface IProps {
  children: React.ReactNode
}
function Bootstrap(props: IProps) {
  // const dispatch = useDispatch();
  // const { step4 } = useAppSelector((state) => state.bootstrap);;

  const { children } = props
  return <>{children}</>
}

export default Bootstrap
