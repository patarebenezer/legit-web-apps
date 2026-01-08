import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service/index'
import { IListParamsAccount, IListResponseAccount } from 'src/types'

const useGetAccount = (props: IListParamsAccount) => {
  const { page, pageSize, idOdooAccount, code, name, accountType, sitesName } = props

  const data = useQuery<IListResponseAccount>(
    ['dataTableAccount', page, pageSize, idOdooAccount, code, name, accountType, sitesName],
    async () => {
      const filter = {
        idOdooAccount: idOdooAccount,
        code: code,
        name: name,
        accountType: accountType,
        sitesName: sitesName,
        pageSize: pageSize,
        page: page
      }
      const { data: axiosData } = await services.getDataAccount(filter)
      return axiosData
    },
    { keepPreviousData: true, refetchOnWindowFocus: false }
  )
  return data
}

export default useGetAccount
