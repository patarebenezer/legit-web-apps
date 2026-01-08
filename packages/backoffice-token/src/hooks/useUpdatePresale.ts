import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsPresale } from 'src/types'

const useUpdatePresale = (props: { tokenId: string }) => {
  const { tokenId } = props
  const data = useMutation(async (payload: IPropsPresale) => {
    return await services.presaleOnRequestEditData(tokenId, payload)
  })
  return data
}

export default useUpdatePresale
