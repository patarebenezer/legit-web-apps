import { useQuery } from '@tanstack/react-query'
import * as services from '../service/index'
import { IApiResponse, IPropPrice } from '../types'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
interface IProps {
  columnFilters: ColumnFiltersState | []
  pagination: PaginationState
  listMasterPriceGroup: IPropPrice[]
  sorting: SortingState
}

const useGetListTable = (props: IProps) => {
  function transformData(data: any[]) {
    const result = []

    for (const obj of data) {
      if (obj.id.includes('price')) {
        const index = parseInt(obj.id.substring(5)) - 1

        if (index >= 0 && index <= result.length) {
          result[index] = obj.value
        } else {
          while (result.length < index) {
            result.push(null)
          }
          result[index] = obj.value
        }
      }
    }

    return result
  }

  const { columnFilters, pagination, listMasterPriceGroup, sorting } = props
  const prices = transformData(columnFilters)

  const data = useQuery<IApiResponse>(
    ['price-group-list-table-data', columnFilters, pagination.pageIndex, pagination.pageSize, sorting],
    async () => {
      const filter = {
        orderBy: 'name',
        sortBy: sorting.length === 0 || !sorting.find(column => column.id === 'product.name')?.desc ? 'asc' : 'desc',
        limit: pagination.pageSize,
        pageIndex: pagination.pageIndex,
        code: columnFilters.find(column => column.id === 'product.code')?.value as string,
        name: columnFilters.find(column => column.id === 'product.name')?.value as string,
        unitOfMeasure: columnFilters.find(column => column.id === 'unitOfMeasure.name')?.value as string,
        prices: JSON.stringify(prices)
      }

      const { data: axiosData } = await services.masterItemPricingApi(filter)
      return axiosData
    },
    {
      keepPreviousData: true,
      select(data) {
        const obj = {}
        for (let i = 0; i < listMasterPriceGroup.length; i++) {
          // @ts-ignore
          obj[`price${listMasterPriceGroup[i].number}`] = {
            masterPriceGroupId: '',
            value: ''
          }
        }
        const newData = data.data.map(item => {
          return {
            ...item,
            ...obj
          }
        })
        return {
          ...data,
          data: newData
        }
      }
    }
  )
  return data
}

export default useGetListTable
