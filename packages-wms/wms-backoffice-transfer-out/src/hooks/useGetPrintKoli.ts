import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiPrintDOResponse } from 'src/types'

type IProps = {
  transferOutId: string
}

const useGetPrintKoli = (props: IProps) => {
  const { transferOutId } = props

  const data = useQuery<IApiPrintDOResponse>(
    ['transfer-out-do-print', transferOutId || 'empty'],
    async () => {
      const { data: axiosData } = await services.getPrintKoli(transferOutId)
      return axiosData
    },
    {
      enabled: Boolean(transferOutId)
    }
  )

  return data
}

export default useGetPrintKoli
