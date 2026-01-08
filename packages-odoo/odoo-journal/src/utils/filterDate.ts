import moment from 'moment'
import { head, toString } from 'lodash'

export const filterDateFrom = (id: string, columnFilters: any) => {
  const filter: undefined | { value: string[] | undefined } = head(columnFilters.filter((x: any) => x.id === id))
  if (filter?.value) {
    return moment(filter?.value[0], 'YYYY-MM-DD').isValid()
      ? moment(toString(filter?.value[0])).format('YYYY-MM-DD')
      : undefined
  }
}

export const filterDateTo = (id: string, columnFilters: any) => {
  const filter: undefined | { value: string[] | undefined } = head(columnFilters.filter((x: any) => x.id === id))
  if (filter?.value) {
    return moment(filter?.value[1], 'YYYY-MM-DD').isValid()
      ? moment(toString(filter?.value[1])).format('YYYY-MM-DD')
      : undefined
  }
}
