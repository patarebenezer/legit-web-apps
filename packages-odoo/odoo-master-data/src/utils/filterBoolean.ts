import { head } from 'lodash'
import type { ColumnFiltersState } from '@tanstack/react-table'

const dataColumnFilterForParamsBoolean = (id: string, columnFilters: ColumnFiltersState) => {
  if (head(columnFilters.filter(x => x.id === id))?.value === 'Inactive') {
    return false
  } else if (head(columnFilters.filter(x => x.id === id))?.value === 'Active') {
    return true
  }
  return undefined
}

export default dataColumnFilterForParamsBoolean
