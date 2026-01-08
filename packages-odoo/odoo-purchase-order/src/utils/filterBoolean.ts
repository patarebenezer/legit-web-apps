import { head } from 'lodash'
import type { ColumnFiltersState } from '@tanstack/react-table'

const dataColumnFilterForParamsBoolean = (id: string, columnFilters: ColumnFiltersState) => {
  if (head(columnFilters.filter(x => x.id === id))?.value === 'Not Sent') {
    return false
  } else if (head(columnFilters.filter(x => x.id === id))?.value === 'Sent') {
    return true
  } else if (head(columnFilters.filter(x => x.id === id))?.value === 'Waiting') {
    return 'Waiting'
  }
  return undefined
}

export default dataColumnFilterForParamsBoolean
