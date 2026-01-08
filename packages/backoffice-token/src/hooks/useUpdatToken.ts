import { useMutation } from '@tanstack/react-query'
import * as services from '../service/index'
import { IPropsToken } from 'src/types'

const useUpdateToken = (props: { tokenId: string }) => {
  const { tokenId } = props
  const data = useMutation(async (payload: IPropsToken) => {
    return await services.tokenOnRequestEditToken(tokenId, payload)
  })
  return data
}

export default useUpdateToken
