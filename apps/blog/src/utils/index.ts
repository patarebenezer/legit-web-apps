import moment from 'moment'

const DATE_FORMAT = 'DD MMM YYYY'

export const formatDate = (date: string, format = DATE_FORMAT) => {
  return moment(date).format(format)
}

export const truncate = (str: string, limit: number): string => {
  try {
    return str.length > limit ? str.slice(0, limit) + '...' : str
  } catch (error) {
    return ''
  }
}
