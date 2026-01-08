import { head } from 'lodash'
import type { ColumnFiltersState } from '@tanstack/react-table'

const dataColumnFilterForParamsInteger = (id: string, columnFilters: ColumnFiltersState) => {
  if (head(columnFilters.filter(x => x.id === id))?.value) {
    return head(columnFilters.filter(x => x.id === id))?.value
  }
  return undefined
}

export default dataColumnFilterForParamsInteger
