/* Third Party Imports */
import dayjs from 'dayjs'

type IParams = {
  date: string
  firstDateOfPeriod: string
  lastDateOfPeriod: string
}

const isBetween = (params: IParams): boolean => {
  const { date, firstDateOfPeriod, lastDateOfPeriod } = params

  return dayjs(date).isBetween(firstDateOfPeriod, lastDateOfPeriod, 'day', '[]')
}

export default isBetween
