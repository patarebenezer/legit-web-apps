import * as services from 'src/service'
import { useQuery } from '@tanstack/react-query'

/* Type Imports */
import { IApiResponsePoNumberDropdown, IPropsDropdownPoNumber } from 'src/types'

const useGetPoNumber = (props: IPropsDropdownPoNumber) => {
  const data = useQuery<IApiResponsePoNumberDropdown>(
    ['dropdown-po-number', props],
    async () => await services.getDropdownPoNumber(props)
  )

  return data
}

export default useGetPoNumber
