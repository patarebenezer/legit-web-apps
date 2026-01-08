import type { ColumnFiltersState } from '@tanstack/react-table'

const getColumnValue = <T>(params: { columnId: string; columnFilters: ColumnFiltersState }): T => {
  const { columnFilters, columnId } = params

  return columnFilters.find(column => column.id === columnId)?.value as T
}

export default getColumnValue
