import { useMutation } from '@tanstack/react-query'
import { IPayloadApplyMember } from '../types'
import * as services from '../service/index'

/**
 * dok lengkap dsini https://tanstack.com/query/v4/docs/guides/queries
 * @returns
 */
const useApplyMember = () => {
  return useMutation(['get-calculate-price-total'], (props: IPayloadApplyMember) => {
    return services.putMemberLifeStyle(props)
  })
}

export default useApplyMember
