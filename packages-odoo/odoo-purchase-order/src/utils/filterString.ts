import { head, toString } from 'lodash'
import type { ColumnFiltersState } from '@tanstack/react-table'

const dataColumnFilterForParamsString = (id: string, columnFilters: ColumnFiltersState) => {
  if (head(columnFilters.filter(x => x.id === id))?.value) {
    return toString(head(columnFilters.filter(x => x.id === id))?.value)
  }
  return undefined
}

export default dataColumnFilterForParamsString
