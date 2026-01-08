import { useQuery } from '@tanstack/react-query'
import * as services from 'src/service'

/* Type Imports */
import type { IApiResponseSalesOut, IPropsDropdownSearch } from 'src/types'

const useGetSalesOutNumber = (props: IPropsDropdownSearch) => {
  const data = useQuery<IApiResponseSalesOut>(
    ['dropdown-list-sales-out', props],
    async () => await services.getDropdownSalesOut(props)
  )

  return data
}

export default useGetSalesOutNumber
