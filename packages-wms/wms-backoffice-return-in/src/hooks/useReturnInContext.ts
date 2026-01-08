import { useContext } from 'react'
import { ReturnInContext, TReturnInContext } from 'src/contexts/ReturnInContextProvider'

const useReturnInContext = () => {
  return useContext(ReturnInContext) as TReturnInContext
}

export default useReturnInContext
