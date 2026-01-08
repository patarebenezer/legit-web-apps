import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResDropdownFcId } from '../types'

interface IProps {
  search: string
}

const useForecastIdDropdown = (props: IProps) => {
  const { search } = props

  const data = useQuery<IApiResDropdownFcId>(
    ['demand-planner-dropdown-fc', search],
    async () => {
      const { data: axiosData } = await services.getForecastIdDropdown(search)
      return axiosData
    },
    { keepPreviousData: true }
  )
  return data
}

export default useForecastIdDropdown
