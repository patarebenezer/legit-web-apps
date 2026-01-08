import { useMutation } from '@tanstack/react-query'
import * as services from '../../service'
import { IFormReroute } from 'src/types'

const useReroutePo = () => {
  const data = useMutation(async (payload: IFormReroute) => {
    return await services.reroutePo(payload)
  })
  return data
}

export default useReroutePo
